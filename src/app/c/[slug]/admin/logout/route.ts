import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, getSessionCookieOptions } from "@/lib/auth";

function slugFromRequest(request: NextRequest): string {
  return request.nextUrl.pathname.split("/")[2] || "";
}

export async function POST(request: NextRequest) {
  // Signing out must only happen through an explicit POST. In particular, do
  // not clear the cookie from a GET: Next.js prefetches links on the dashboard.
  const slug = slugFromRequest(request);
  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: `/c/${slug}/admin/login` },
  });
  response.cookies.set(SESSION_COOKIE, "", {
    ...getSessionCookieOptions(request),
    maxAge: 0,
  });
  return response;
}
