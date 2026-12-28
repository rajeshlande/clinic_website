import { NextRequest, NextResponse } from "next/server";
import { requestSession } from "@/lib/api-auth";
import { updateAppointment } from "@/lib/store";
import type { AppointmentStatus } from "@/lib/types";

const allowed: AppointmentStatus[] = ["requested", "confirmed", "completed", "cancelled"];

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const clinicId = request.nextUrl.searchParams.get("clinicId") || "";
  const session = requestSession(request, clinicId);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json() as { status?: AppointmentStatus };
  if (!body.status || !allowed.includes(body.status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const appointment = updateAppointment(clinicId, id, { status: body.status });
  if (!appointment) return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
  return NextResponse.json({ ok: true, appointment });
}
