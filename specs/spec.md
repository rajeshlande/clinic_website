# Spec — OPD Clinic Website Platform (India / Maharashtra)

## Problem
OPD clinic owners in India need attractive, mobile-friendly websites with online
appointment booking, multilingual support, and compliance with the Maharashtra
Clinical Establishments (Registration & Regulation) Act, 2026. They need to
launch quickly by copying a design and configuring it through their own admin
panel — no developers required.

## Goals (MUST)
- 10 visually distinct, responsive website **designs** (themes).
- Online **appointment booking** on every site (public form → stored → admin-managed).
- Per-clinic **admin panel**: edit profile, services, doctors, charges, patient
  rights, registration info, languages, theme; manage appointments.
- **Multilingual** UI (EN/HI/MR/TA/TE/BN/GU) + compliance content in EN/HI/MR.
- **Bill-2026 compliance** baked in: registration display, published charges,
  patient-rights charter, emergency/Golden-Hour notice, grievance, privacy.
- **Copy-to-configure**: spawn a new clinic from a template in the admin.

## Non-goals (for v1)
- Real payment gateway, real SMS/email (stubbed, pluggable).
- Live EHR/ABHA integration (structure left for later).
- Multi-server horizontal scaling (single-node file store is fine for demo).

## Users
1. **Clinic owner / admin** — configures their site & manages appointments.
2. **Patient (public)** — browses site, switches language, books appointment.
3. **Platform operator** — seeds/clones clinics & designs.

## Data model
- `Clinic`: id(slug), name, tagline, about{lang}, address, contact, hours,
  themeId, enabledLanguages[], registration{certNo,validFrom,validTo,authority},
  charges[]{category,item,price}, patientRights{lang}, emergencyNote{lang},
  grievance{officer,name,phone,email}, privacyNote{lang}, services[],
  doctors[], testimonials[], gallery[], settings.
- `Appointment`: id, clinicId, patient{name,phone,email,age,gender},
  department, doctor, date, time, reason, status, createdAt, notes.
- `AdminUser`: clinicId, username, passwordHash, role.

## Themes (10)
Token + layout engine; each theme sets colors, fonts, radius, shadow, hero
layout, decorative motif. 10 identities:
1 Arogya Minimal · 2 Ayush Heritage · 3 MediTech Neon · 4 GreenCare ·
5 BoldCare · 6 Serene · 7 TrustCorp · 8 NeoBrutal · 9 FamilyWarm · 10 LuxeCare.

## Compliance mapping
| Bill section | Platform feature |
|---|---|
| 9,19,29 | Registration badge + certificate display (config-driven) |
| 11 | "Charges / Rates" published page (multilingual, EN/HI/MR) |
| 13 | "Patient Rights" charter page (multilingual, EN/HI/MR) |
| 10(2)(3) | Emergency / Golden-Hour notice section |
| 48,51 | Records & notifiable-disease privacy note + grievance officer |
| 35 | Appeal/grievance contact in footer |

## Acceptance
- `npm run build` succeeds.
- `/` lists 10 designs; each `/c/<slug>` renders its theme, fully responsive.
- Booking form saves an appointment; admin can confirm/cancel it.
- Switching language changes UI chrome + compliance text.
- Admin login per clinic; edits persist to the store.
