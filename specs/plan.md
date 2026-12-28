# Plan — Implementation approach

## Tech stack (chosen)
- **Next.js 16.5.3 (App Router) + TypeScript** — one app serves all clinics via `/c/[slug]`.
- **Tailwind CSS** — fast, consistent, responsive utility styling.
- **Token-driven Theme Engine** — `themes.ts` holds 10 theme descriptors
  (colors, fonts, radius, shadow, heroLayout, motif). Sections read CSS vars,
  so 10 distinct designs come from shared, maintainable code.
- **File-based JSON store** (`lib/store.ts`) — no native deps, runs anywhere,
  trivially copyable. Seeded with 10 demo clinics (one per theme).
- **Cookie sessions + scrypt** (`lib/auth.ts`) — per-clinic admin auth.
- **Lightweight i18n** — dictionaries in `i18n/dictionaries/*.json` (EN/HI/MR/
  TA/TE/BN/GU); locale via cookie + `?lang=`. Compliance text pre-filled in
  EN/HI/MR per the bill.
- **Appwrite-free**: booking & admin are route handlers + server components.

## Routing
- `/` — gallery of the 10 designs (live previews, "use this design" → clone).
- `/c/[slug]` — public clinic site (theme-rendered sections + booking).
- `/c/[slug]/charges`, `/c/[slug]/patient-rights` — compliance pages.
- `/c/[slug]/admin/login` + `/c/[slug]/admin/*` — per-clinic dashboard.
- `/api/appointments` (POST list/create), `/api/admin/*` (auth + CRUD).

## Build order
1. Scaffold: package.json, tsconfig, next/tailwind/postcss configs, globals.
2. `lib/types.ts`, `lib/store.ts`, seed 10 clinics, `lib/i18n`, `lib/auth`.
3. Theme engine: `lib/themes.ts` (10), `ThemeProvider`, `ui/*` primitives.
4. Public sections: Nav, Hero, Services, Doctors, Stats, Booking, Testimonials,
   Compliance (Registration/Charges/Rights/Emergency/Grievance/Privacy), Footer.
5. Booking flow: form + validation + API + confirmation + admin management.
6. Admin: login, layout, dashboard, profile/services/doctors/charges/rights/
   languages/theme/appointments/clone.
7. Compliance content (EN/HI/MR bill text) + multilingual wiring.
8. Landing gallery + README + responsive polish.
9. `npm run build`, run dev server, verify.

## Risks & mitigations
- **Font fetch at build** → use CSS `@import` (browser-side) + strong fallbacks.
- **Native DB builds** → avoided via JSON store.
- **Context size** → token engine keeps section code DRY; 10 themes = 10 objects.
- **Translation accuracy** → EN/HI/MR compliance text sourced from the bill; UI
  dictionaries are best-effort and editable in admin.
