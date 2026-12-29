import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "opd_admin_session";
const SECRET = process.env.SESSION_SECRET || "opd-clinic-local-demo-secret-change-in-production";
const MAX_AGE = 60 * 60 * 24 * 7;

export interface Session {
  clinicId: string;
  username: string;
  exp: number;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
}

export function createSessionToken(clinicId: string, username: string): string {
  const payload = Buffer.from(
    JSON.stringify({ clinicId, username, exp: Date.now() + MAX_AGE * 1000 })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string): Session | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
    if (!session.clinicId || !session.username || session.exp < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};

// Embedded previews can be cross-site and sandboxed. Use Lax for ordinary
// same-site browser requests, but None + Secure for cross-site HTTPS previews
// so the session cookie survives the post-login navigation.
export function getSessionCookieOptions(request?: { headers: Headers }) {
  const fetchSite = request?.headers.get("sec-fetch-site");
  const isSameSite = fetchSite === "same-origin" || fetchSite === "same-site";
  const secure = sessionCookieOptions.secure || !isSameSite;
  return {
    ...sessionCookieOptions,
    secure,
    sameSite: (isSameSite ? "lax" : "none") as "lax" | "none",
  };
}
