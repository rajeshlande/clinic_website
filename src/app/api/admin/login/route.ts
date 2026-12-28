import { NextRequest, NextResponse } from "next/server";
import { getAdmin, getClinic } from "@/lib/store";
import { verifyPassword } from "@/lib/password";
import { createSessionToken, getSessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";

const INVALID_LOGIN = "Invalid clinic, username or password.";

function redirect(location: string): NextResponse {
  // A relative Location preserves the public preview host instead of using
  // Next's internal localhost URL behind the sandbox proxy.
  return new NextResponse(null, { status: 303, headers: { Location: location } });
}

function allowedOrigin(request: NextRequest): string | null {
  const origin = request.headers.get("origin");
  if (!origin) return null;
  if (origin === "null") return origin;
  try {
    const hostname = new URL(origin).hostname;
    if (
      hostname === request.nextUrl.hostname ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.endsWith(".e2b.app") ||
      hostname === "arena.ai" ||
      hostname.endsWith(".arena.ai")
    ) return origin;
  } catch {
    // Ignore malformed origins.
  }
  return null;
}

function withCors(response: NextResponse, request: NextRequest): NextResponse {
  const origin = allowedOrigin(request);
  if (origin) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Credentials", "true");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    response.headers.append("Vary", "Origin");
  }
  return response;
}

export async function OPTIONS(request: NextRequest) {
  return withCors(new NextResponse(null, { status: 204 }), request);
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    const isForm = contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data");
    let clinicId = "";
    let username = "";
    let password = "";
    let next = "";

    if (isForm) {
      const form = await request.formData();
      clinicId = String(form.get("clinicId") || "");
      username = String(form.get("username") || "");
      password = String(form.get("password") || "");
      next = String(form.get("next") || "");
    } else {
      const body = await request.json() as { clinicId?: string; username?: string; password?: string; next?: string };
      clinicId = body.clinicId || "";
      username = body.username || "";
      password = body.password || "";
      next = body.next || "";
    }

    const clinic = clinicId ? getClinic(clinicId) : undefined;
    const admin = clinic && username ? getAdmin(clinic.slug, username) : undefined;
    const valid = Boolean(clinic && admin && password && verifyPassword(password, admin.passwordHash));
    const respond = (response: NextResponse) => withCors(response, request);

    if (!valid || !clinic || !admin) {
      if (isForm && clinic) {
        const params = new URLSearchParams({ error: INVALID_LOGIN });
        if (next) params.set("next", next);
        return respond(redirect(`/c/${clinic.slug}/admin/login?${params.toString()}`));
      }
      return respond(NextResponse.json({ error: INVALID_LOGIN }, { status: 401 }));
    }

    const destination = next && next.startsWith("/") && !next.startsWith("//")
      ? next
      : `/c/${clinic.slug}/admin`;
    const cookieOptions = getSessionCookieOptions(request);

    if (isForm) {
      const response = redirect(destination);
      response.cookies.set(SESSION_COOKIE, createSessionToken(clinic.slug, admin.username), cookieOptions);
      return respond(response);
    }

    const response = NextResponse.json({ ok: true, clinicId: clinic.slug });
    response.cookies.set(SESSION_COOKIE, createSessionToken(clinic.slug, admin.username), cookieOptions);
    return respond(response);
  } catch {
    return withCors(NextResponse.json({ error: "Unable to read login details." }, { status: 400 }), request);
  }
}
