# Tasks

## Phase 0 — Spec (spec-kit SDD)
- [x] constitution.md
- [x] spec.md
- [x] plan.md

## Phase 1 — Scaffold
- [x] package.json + tsconfig + next.config + tailwind + postcss + globals
- [x] Install dependencies (Next.js 14.2.35)
- [x] Root layout + base CSS variables

## Phase 2 — Core libs
- [x] types.ts (Clinic, Appointment, AdminUser, Theme)
- [x] store.ts (JSON file store + seed loader)
- [x] seed 10 demo clinics (one per theme)
- [x] i18n dictionaries (EN/HI/MR/TA/TE/BN/GU) + loader
- [x] auth.ts (scrypt passwords, signed cookie sessions, route guards)

## Phase 3 — Theme engine
- [x] themes.ts: 10 theme descriptors
- [x] ThemeProvider (sets CSS vars from theme)
- [x] UI primitives (Container, Button, Badge, motifs, headings)

## Phase 4 — Public site
- [x] Nav + language switcher
- [x] Hero layouts (split/centered/fullBleed/sidebar/magazine)
- [x] Services, Doctors, Stats, Testimonials sections
- [x] Booking section + form
- [x] Compliance sections (Registration, Charges, Rights, Emergency, Grievance, Privacy)
- [x] Footer
- [x] /c/[slug] page composing sections per theme

## Phase 5 — Booking flow
- [x] POST /api/appointments (validate, store, reference)
- [x] Admin appointment list + confirm/complete/cancel/reopen

## Phase 6 — Admin panel
- [x] Login + per-clinic session guards
- [x] Dashboard + profile editor
- [x] Services / Doctors CRUD
- [x] Charges editor (compliance)
- [x] Patient Rights / Emergency / Grievance / Privacy editors
- [x] Languages + Theme selectors + visibility toggles
- [x] Clone-clinic (copy to configure)

## Phase 7 — Compliance + i18n wiring
- [x] EN/HI/MR bill text for rights, charges, emergency and privacy
- [x] Multilingual public and compliance pages

## Phase 8 — Landing + docs
- [x] / gallery of 10 designs
- [x] README (setup, demo access, how to clone a site, compliance notes)
- [x] Responsive/accessibility polish

## Phase 9 — Verify
- [x] npm run build passes
- [x] Dev server runs; all 10 designs + compliance routes return HTTP 200
- [x] Booking persistence and admin confirm/cancel smoke-tested
- [x] Per-clinic login, settings persistence and clone login smoke-tested

## Verification notes
- `npm run build` — passed.
- Fresh seed — 10 clinics, 10 admins, 0 appointments.
- Public routes — `/`, all `/c/<slug>` examples, charges and patient-rights pages — HTTP 200.
- Demo login — `admin` / `demo1234`; dashboard and settings — HTTP 200.
- Generated `data/db.json` is gitignored and reseeds automatically.
