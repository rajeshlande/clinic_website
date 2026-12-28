// Core domain types for the OPD clinic platform.

export type Lang = "en" | "hi" | "mr" | "ta" | "te" | "bn" | "gu";

export const ALL_LANGS: Lang[] = ["en", "hi", "mr", "ta", "te", "bn", "gu"];

export const LANG_META: Record<Lang, { label: string; native: string; flag: string }> = {
  en: { label: "English", native: "English", flag: "🇬🇧" },
  hi: { label: "Hindi", native: "हिन्दी", flag: "🇮🇳" },
  mr: { label: "Marathi", native: "मराठी", flag: "🪔" },
  ta: { label: "Tamil", native: "தமிழ்", flag: "🪔" },
  te: { label: "Telugu", native: "తెలుగు", flag: "🪔" },
  bn: { label: "Bengali", native: "বাংলা", flag: "🪔" },
  gu: { label: "Gujarati", native: "ગુજરાતી", flag: "🪔" },
};

export interface LocalizedText {
  en: string;
  hi?: string;
  mr?: string;
  ta?: string;
  te?: string;
  bn?: string;
  gu?: string;
}

export type HeroLayout = "split" | "centered" | "fullBleed" | "sidebar" | "magazine";
export type Motif = "none" | "mandala" | "leaf" | "blob" | "grid" | "dots" | "wave";

export interface ThemeDescriptor {
  id: string;
  name: string;
  vibe: string;
  colors: {
    brand: string;
    brandDark: string;
    accent: string;
    bg: string;
    surface: string;
    ink: string;
    muted: string;
    line: string;
  };
  fonts: { head: string; body: string };
  radius: string;
  shadow: string;
  shadowLg: string;
  heroLayout: HeroLayout;
  motif: Motif;
  dark?: boolean;
}

export interface Service {
  id: string;
  icon: string; // emoji or short code
  title: LocalizedText;
  desc: LocalizedText;
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  speciality: LocalizedText;
  experience: string; // e.g. "12 yrs"
  photo?: string; // url or emoji avatar
  bio?: LocalizedText;
  days?: string; // e.g. "Mon–Sat"
  timings?: string;
}

export interface ChargeItem {
  category: LocalizedText;
  item: LocalizedText;
  price: string; // e.g. "₹300" or "Free"
}

export interface Testimonial {
  id: string;
  name: string;
  text: LocalizedText;
  rating: number;
}

export interface RegistrationInfo {
  certNo: string;
  authority: string;
  validFrom: string;
  validTo: string;
  status: "registered" | "provisional";
}

export interface GrievanceInfo {
  officer: string;
  phone: string;
  email: string;
  note: LocalizedText;
}

export interface ClinicSettings {
  showCharges: boolean;
  showPatientRights: boolean;
  showEmergency: boolean;
  showGrievance: boolean;
  showRegistration: boolean;
  showTestimonials: boolean;
  showStats: boolean;
  bookingEnabled: boolean;
  appointmentSlots: string[]; // e.g. ["09:00","09:30",...]
  maxAdvanceDays: number;
}

export interface Clinic {
  slug: string;
  name: string;
  tagline: LocalizedText;
  about: LocalizedText;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  whatsapp?: string;
  email: string;
  mapUrl?: string;
  hours: LocalizedText;
  themeId: string;
  enabledLanguages: Lang[];
  defaultLanguage: Lang;
  registration: RegistrationInfo;
  charges: ChargeItem[];
  chargesNote: LocalizedText;
  patientRights: LocalizedText; // intro paragraph
  emergencyNote: LocalizedText;
  privacyNote: LocalizedText;
  grievance: GrievanceInfo;
  services: Service[];
  doctors: Doctor[];
  testimonials: Testimonial[];
  stats: { value: string; label: LocalizedText }[];
  settings: ClinicSettings;
  createdAt: string;
}

export type AppointmentStatus =
  | "requested"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Appointment {
  id: string;
  clinicId: string;
  patientName: string;
  phone: string;
  email?: string;
  age?: string;
  gender?: string;
  department: string;
  doctor?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  reason?: string;
  status: AppointmentStatus;
  createdAt: string;
  notes?: string;
}

export interface AdminUser {
  clinicId: string;
  username: string;
  passwordHash: string; // scrypt: salt:hash
  role: "owner" | "staff";
  createdAt: string;
}
