import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed tokens for gated project videos. No database: a token carries its own
 * payload and an HMAC signature made with ACCESS_SECRET. Changing the secret
 * revokes every token that was issued.
 */

type Purpose = "request" | "grant";

/** Grants last 90 days, then the viewer must ask again. */
const GRANT_MS = 90 * 24 * 60 * 60 * 1000;

function secret(): string {
  const s = process.env.ACCESS_SECRET;
  if (!s) throw new Error("ACCESS_SECRET is not set");
  return s;
}

function sign(body: string, purpose: Purpose): string {
  return createHmac("sha256", secret()).update(`${purpose}:${body}`).digest("base64url");
}

function sigMatches(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Signs a payload. The purpose stops a request token being used as a grant, or the reverse. */
export function makeToken(payload: Record<string, unknown>, purpose: Purpose): string {
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return `${body}.${sign(body, purpose)}`;
}

/** Returns the payload if the signature is valid, otherwise null. */
export function readToken<T extends Record<string, unknown>>(
  token: string | undefined,
  purpose: Purpose,
): T | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig || !sigMatches(sig, sign(body, purpose))) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

/** Grant payload for one viewer and one project, valid until exp. */
export function makeGrant(projectSlug: string, email: string): string {
  return makeToken({ p: projectSlug, e: email, exp: Date.now() + GRANT_MS }, "grant");
}

/** True when the token is a valid, unexpired grant for this project. */
export function hasGrant(token: string | undefined, projectSlug: string): boolean {
  const g = readToken<{ p: string; e: string; exp: number }>(token, "grant");
  return !!g && g.p === projectSlug && g.exp > Date.now();
}

export function siteUrl(): string {
  return (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}
