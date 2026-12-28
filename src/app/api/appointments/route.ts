import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { addAppointment, getClinic, isSlotTaken } from "@/lib/store";
import type { Appointment } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Partial<Appointment> & { clinicId?: string };
    const clinic = body.clinicId ? getClinic(body.clinicId) : undefined;
    if (!clinic) return NextResponse.json({ error: "Clinic not found." }, { status: 404 });
    if (!clinic.settings.bookingEnabled) return NextResponse.json({ error: "Online booking is currently unavailable." }, { status: 409 });
    const required = ["patientName", "phone", "department", "date", "time"] as const;
    for (const key of required) {
      if (typeof body[key] !== "string" || !(body[key] as string).trim()) return NextResponse.json({ error: `Please provide ${key}.` }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date!) || !/^\d{2}:\d{2}$/.test(body.time!)) return NextResponse.json({ error: "Please choose a valid date and time." }, { status: 400 });
    const today = new Date().toISOString().slice(0, 10);
    const maxDate = new Date(Date.now() + clinic.settings.maxAdvanceDays * 86400000).toISOString().slice(0, 10);
    if (body.date! < today || body.date! > maxDate) return NextResponse.json({ error: "Please choose a date within the available booking window." }, { status: 400 });
    if (!clinic.settings.appointmentSlots.includes(body.time!)) return NextResponse.json({ error: "Please choose an available time slot." }, { status: 400 });
    if (isSlotTaken(clinic.slug, body.date!, body.time!)) return NextResponse.json({ error: "That slot was just booked. Please choose another time." }, { status: 409 });
    const appointment: Appointment = {
      id: randomUUID(),
      clinicId: clinic.slug,
      patientName: body.patientName!.trim(),
      phone: body.phone!.trim(),
      email: body.email?.trim() || undefined,
      age: body.age?.trim() || undefined,
      gender: body.gender || undefined,
      department: body.department!.trim(),
      doctor: body.doctor?.trim() || undefined,
      date: body.date!,
      time: body.time!,
      reason: body.reason?.trim() || undefined,
      status: "requested",
      createdAt: new Date().toISOString(),
    };
    addAppointment(appointment);
    return NextResponse.json({ ok: true, reference: `OPD-${appointment.id.slice(0, 8).toUpperCase()}`, appointment }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save your appointment. Please try again." }, { status: 400 });
  }
}
