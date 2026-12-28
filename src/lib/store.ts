import fs from "fs";
import path from "path";
import type { AdminUser, Appointment, Clinic } from "./types";
import { seedClinics, seedAdmins } from "./seed";

// File-based JSON store — no native deps, trivially copyable/deployable.
// Data lives in <repo>/data/db.json (gitignored). Seeded on first access.

interface Db {
  clinics: Clinic[];
  appointments: Appointment[];
  admins: AdminUser[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");
let cache: Db | null = null;

function load(): Db {
  if (cache) return cache;
  try {
    if (fs.existsSync(DB_PATH)) {
      cache = JSON.parse(fs.readFileSync(DB_PATH, "utf8")) as Db;
      return cache;
    }
  } catch {
    // fall through to seed
  }
  cache = {
    clinics: seedClinics(),
    appointments: [],
    admins: seedAdmins(),
  };
  save(cache);
  return cache;
}

function save(db: Db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
  cache = db;
}

// ---- Clinics ----
export function listClinics(): Clinic[] {
  return load().clinics;
}

export function getClinic(slug: string): Clinic | undefined {
  return load().clinics.find((c) => c.slug === slug);
}

export function createClinic(clinic: Clinic): Clinic {
  const db = load();
  db.clinics.push(clinic);
  save(db);
  return clinic;
}

export function updateClinic(slug: string, patch: Partial<Clinic>): Clinic | null {
  const db = load();
  const idx = db.clinics.findIndex((c) => c.slug === slug);
  if (idx === -1) return null;
  db.clinics[idx] = { ...db.clinics[idx], ...patch };
  save(db);
  return db.clinics[idx];
}

export function deleteClinic(slug: string): boolean {
  const db = load();
  const before = db.clinics.length;
  db.clinics = db.clinics.filter((c) => c.slug !== slug);
  db.appointments = db.appointments.filter((a) => a.clinicId !== slug);
  db.admins = db.admins.filter((a) => a.clinicId !== slug);
  save(db);
  return db.clinics.length !== before;
}

export function cloneClinic(sourceSlug: string, newSlug: string, newName: string): Clinic | null {
  const src = getClinic(sourceSlug);
  if (!src) return null;
  const copy: Clinic = {
    ...JSON.parse(JSON.stringify(src)),
    slug: newSlug,
    name: newName,
    createdAt: new Date().toISOString(),
  };
  return createClinic(copy);
}

// ---- Appointments ----
export function addAppointment(appt: Appointment): Appointment {
  const db = load();
  db.appointments.push(appt);
  save(db);
  return appt;
}

export function listAppointments(clinicId: string): Appointment[] {
  return load()
    .appointments.filter((a) => a.clinicId === clinicId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function updateAppointment(
  clinicId: string,
  id: string,
  patch: Partial<Appointment>
): Appointment | null {
  const db = load();
  const idx = db.appointments.findIndex((a) => a.id === id && a.clinicId === clinicId);
  if (idx === -1) return null;
  db.appointments[idx] = { ...db.appointments[idx], ...patch };
  save(db);
  return db.appointments[idx];
}

export function isSlotTaken(clinicId: string, date: string, time: string): boolean {
  return load().appointments.some(
    (a) =>
      a.clinicId === clinicId &&
      a.date === date &&
      a.time === time &&
      a.status !== "cancelled"
  );
}

// ---- Admins ----
export function getAdmin(clinicId: string, username: string): AdminUser | undefined {
  return load().admins.find((a) => a.clinicId === clinicId && a.username === username);
}

export function setAdminPassword(
  clinicId: string,
  username: string,
  passwordHash: string
): void {
  const db = load();
  const idx = db.admins.findIndex((a) => a.clinicId === clinicId && a.username === username);
  if (idx === -1) {
    db.admins.push({
      clinicId,
      username,
      passwordHash,
      role: "owner",
      createdAt: new Date().toISOString(),
    });
  } else {
    db.admins[idx].passwordHash = passwordHash;
  }
  save(db);
}
