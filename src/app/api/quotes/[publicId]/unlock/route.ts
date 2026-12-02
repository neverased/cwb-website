import type { NextRequest } from "next/server";

import { QUOTE_SESSION_SECONDS } from "@/lib/quotes/credentials";
import {
  quoteJson,
  type QuoteRouteContext,
  readQuoteJson,
  sameQuoteOrigin,
} from "@/lib/quotes/http";
import {
  getQuoteRecord,
  grantQuoteAccess,
  quoteCookieName,
  quoteIsAvailable,
} from "@/lib/quotes/server";
import { checkQuoteUnlock } from "@/lib/quotes/unlock";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest, context: QuoteRouteContext) {
  if (!sameQuoteOrigin(request))
    return quoteJson({ error: "Niedozwolone żądanie." }, 403);
  let password: unknown;
  try {
    ({ password } = await readQuoteJson(request));
  } catch {
    return quoteJson({ error: "Nieprawidłowe dane." }, 400);
  }
  if (
    typeof password !== "string" ||
    password.length > 256 ||
    !password.length
  ) {
    return quoteJson(
      { error: "Nieprawidłowe hasło lub oferta jest niedostępna." },
      401,
    );
  }
  const { publicId } = await context.params;
  const record = await getQuoteRecord(publicId);
  if (!record || !quoteIsAvailable(record))
    return quoteJson(
      { error: "Nieprawidłowe hasło lub oferta jest niedostępna." },
      401,
    );
  const result = await checkQuoteUnlock(
    publicId,
    request.headers,
    password,
    record.passwordHash!,
  );
  if (result.outcome === "limited")
    return quoteJson({ error: "Zbyt wiele prób. Spróbuj później." }, 429, {
      "Retry-After": String(result.retryAfter),
    });
  if (result.outcome === "busy")
    return quoteJson({ error: "Spróbuj ponownie za chwilę." }, 503, {
      "Retry-After": "1",
    });
  if (result.outcome === "incorrect") {
    return quoteJson(
      { error: "Nieprawidłowe hasło lub oferta jest niedostępna." },
      401,
    );
  }
  const token = await grantQuoteAccess(record);
  if (!token) return quoteJson({ error: "Oferta jest niedostępna." }, 401);
  const response = quoteJson({ ok: true });
  response.cookies.set(quoteCookieName(publicId), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: QUOTE_SESSION_SECONDS,
  });
  return response;
}
