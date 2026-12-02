import { isIP, SocketAddress } from "node:net";

// The public edge must replace incoming forwarding headers before passing them
// through the authenticated backend proxy. Later entries identify proxy hops.
export function getClientAddress(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  const raw = (forwarded?.split(",", 1)[0] ?? headers.get("x-real-ip"))?.trim();
  if (!raw || raw.includes("%")) return "unknown";
  const family = isIP(raw);
  if (!family) return "unknown";
  if (family === 4) return raw;
  const canonical = new SocketAddress({ address: raw, family: "ipv6" }).address;
  return canonical.startsWith("::ffff:")
    ? canonical.slice("::ffff:".length)
    : canonical;
}
