import { NextRequest, NextResponse } from "next/server";
import { requestSession } from "@/lib/api-auth";
import { updateClinic } from "@/lib/store";
import { ALL_LANGS, type Clinic } from "@/lib/types";
import { THEMES } from "@/lib/themes";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = requestSession(request, slug);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json() as { clinic?: Clinic };
    const incoming = body.clinic;
    if (!incoming || !incoming.name || !incoming.slug) {
      return NextResponse.json({ error: "Invalid clinic data" }, { status: 400 });
    }
    if (!Array.isArray(incoming.enabledLanguages) || incoming.enabledLanguages.length === 0 || incoming.enabledLanguages.some((language) => !ALL_LANGS.includes(language))) {
      return NextResponse.json({ error: "Choose at least one supported language." }, { status: 400 });
    }
    if (!THEMES.some((theme) => theme.id === incoming.themeId)) {
      return NextResponse.json({ error: "Unknown theme" }, { status: 400 });
    }
    const safe: Clinic = { ...incoming, slug };
    const updated = updateClinic(slug, safe);
    if (!updated) return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    return NextResponse.json({ ok: true, clinic: updated });
  } catch {
    return NextResponse.json({ error: "Unable to save clinic settings." }, { status: 400 });
  }
}
