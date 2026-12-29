import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken, type Session } from "./auth";

export function requestSession(request: NextRequest, clinicId: string): Session | null {
  const session = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session || session.clinicId !== clinicId) return null;
  return session;
}
