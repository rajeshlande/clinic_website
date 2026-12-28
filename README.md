# OPD/ATLAS — clinic websites for India

A multi-tenant Next.js platform for OPD clinics. It includes **10 distinct, responsive designs**, online appointment booking, a private admin panel per clinic, multilingual UI, and structured Maharashtra Clinical Establishments (Registration & Regulation) Act, 2026 content.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The home page lists all ten designs. A public clinic is available at `/c/<slug>`, for example:

- `/c/arogya-clinic`
- `/c/ayush-ayurveda?lang=mr`
- `/c/meditech-clinic?lang=hi`

## Demo admin access

Every seeded clinic uses:

- **Username:** `admin`
- **Password:** `demo1234`

Open `/c/arogya-clinic/admin/login` (or any other clinic's login URL). The dashboard supports appointment confirmation/cancellation and site settings. **Change these credentials before a production deployment.**

## Copy a website and configure it

1. Open a design on the home page.
2. Choose **Copy design**, or open `/c/<slug>/admin/login`.
3. Sign in and open **Clone site**.
4. Enter a new clinic name and URL slug. The clone receives its own admin panel and editable JSON data.
5. Open **Site settings** to change the profile, theme, languages, services, doctors, charges and compliance text.

## Data and deployment

- Data is stored in `data/db.json` (gitignored) and seeded on first use. No native database or external service is required.
- Appointment requests are saved locally and managed by the clinic admin.
- Sessions are HTTP-only, signed cookies using Node scrypt password hashes. Set a strong `SESSION_SECRET` in production.
- For a multi-server or high-traffic deployment, replace the JSON store with a shared database while keeping the same domain/API contracts.

## Compliance notes

The seeded content maps to Bill 51 of 2026: registration display (sections 9/19/29), rates publication (section 11), Patient Rights (section 13), emergency/Golden Hour (section 10), records/privacy and reporting (sections 48/51), and grievance/appeal contact (section 35). Compliance text is provided in English, Hindi and Marathi; UI chrome also includes Tamil, Telugu, Bengali and Gujarati.

This is demonstration content, not legal advice. A clinic must review the final Act, its own registration details, rates and notices with a qualified professional before launch.

## Tech stack

Next.js App Router · TypeScript · Tailwind CSS · token-driven theme engine · file-based JSON store · Node crypto authentication. The SDD artifacts are in `specs/` (constitution, spec, plan, tasks).
