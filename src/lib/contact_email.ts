const utf8 = new TextEncoder();

export const contactEmailIssue = (email: string) => {
  const [local, domain, extra] = email.split("@");
  if (!local || !domain || extra !== undefined) return "format";
  if (utf8.encode(local).length > 64) return "length";

  const atom = /^[\p{L}\p{M}\p{N}!#$%&'*+/=?^_`{|}~-]+$/u;
  const parts = local.split(".");
  if (parts.includes("")) return "dots";
  if (!parts.every((part) => atom.test(part))) return "format";
  if (!domain.includes(".") || !/^[\p{L}\p{M}\p{N}.-]+$/u.test(domain))
    return "format";

  // The URL hostname parser converts international domain names to ASCII.
  try {
    const labels = new URL(`https://${domain}`).hostname.split(".");
    if (
      !labels.every((label) =>
        /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
      )
    )
      return "format";
  } catch {
    return "format";
  }
};

export const isEmailValid = (email: string) => !contactEmailIssue(email);
