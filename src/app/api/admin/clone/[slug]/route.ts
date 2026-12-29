import { NextRequest, NextResponse } from "next/server";
import { requestSession } from "@/lib/api-auth";
import { cloneClinic, getClinic } from "@/lib/store";
import { setAdminPassword } from "@/lib/store";
import { hashPassword } from "@/lib/password";

export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = requestSession(request, slug);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json() as { newSlug?: string; newName?: string };
    const newSlug = body.newSlug?.trim().toLowerCase() || "";
    const newName = body.newName?.trim() || "";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(newSlug) || !newName) return NextResponse.json({ error: "Enter a valid clinic name and URL slug." }, { status: 400 });
    if (getClinic(newSlug)) return NextResponse.json({ error: "That URL slug is already in use." }, { status: 409 });
    const clinic = cloneClinic(slug, newSlug, newName);
    if (!clinic) return NextResponse.json({ error: "Source clinic not found" }, { status: 404 });
    setAdminPassword(newSlug, "admin", hashPassword("demo1234", `demo:${newSlug}`));
    return NextResponse.json({ ok: true, clinic }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to clone this website." }, { status: 400 });
  }
}
