// The dashboard session: the token nikxel-api hands over after Google sign-in (its siteSession.js),
// "<payload>.<mac>" in base64url, payload {e: email, n: name, x: expiry ms}, mac = HMAC-SHA256 with
// SITE_SESSION_SECRET (server-only env, the same value as the API's). Web Crypto, so the proxy and
// server components can both check it.

export const SESSION_COOKIE = "nx_session";
export const SESSION_MAX_AGE = 30 * 24 * 60 * 60; // seconds; the API signs 30 days

export type Session = { email: string; name: string | null };

const fromB64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

/** The signed-in person for a valid, unexpired token; null for anything else. */
export async function readSession(token: string | undefined): Promise<Session | null> {
  const secret = process.env.SITE_SESSION_SECRET;
  const [payload, mac] = (token ?? "").split(".");
  if (!secret || !payload || !mac) return null;
  try {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("HMAC", key, fromB64url(mac), new TextEncoder().encode(payload)))) return null;
    const p = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    return typeof p.e === "string" && p.x > Date.now() ? { email: p.e, name: p.n ?? null } : null;
  } catch {
    return null;
  }
}
