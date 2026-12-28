import { NextRequest, NextResponse } from "next/server";
import { getAdmin, getClinic } from "@/lib/store";
import { verifyPassword } from "@/lib/password";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { clinicId?: string; username?: string; password?: string };
    const clinic = body.clinicId ? getClinic(body.clinicId) : undefined;
    const admin = clinic && body.username ? getAdmin(clinic.slug, body.username) : undefined;
    if (!clinic || !admin || !body.password || !verifyPassword(body.password, admin.passwordHash)) {
      return NextResponse.json({ error: "Invalid clinic, username or password." }, { status: 401 });
    }
    const response = NextResponse.json({ ok: true, clinicId: clinic.slug });
    response.cookies.set(SESSION_COOKIE, createSessionToken(clinic.slug, admin.username), sessionCookieOptions);
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to read login details." }, { status: 400 });
  }
}
