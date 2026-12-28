# Constitution — OPD Clinic Website Platform

Principles that govern every decision in this project.

## 1. Compliance by default (Maharashtra CE Act, 2026)
Every clinic site MUST be able to display, in Marathi/Hindi/English:
registration certificate & number, a published rate/charge schedule, the
Charter of Patients' Rights, emergency/Golden-Hour commitment, grievance
officer, and a privacy/records notice. These are not optional add-ons — they
are first-class, pre-filled sections the admin can edit.

## 2. One codebase, many distinct designs
Build a single, multi-tenant platform. A "design" is a **theme** (a token +
layout descriptor). Adding the 11th design means adding one token object, not
a new project. This is what makes cloning & configuring trivial.

## 3. Copy-to-configure
A new clinic = a copy of a config record (name, services, doctors, charges,
theme, languages). The admin panel is per-clinic. No code changes to onboard
a clinic or switch its design.

## 4. Multilingual is a requirement, not a feature
UI chrome ships in EN/HI/MR/TA/TE/BN/GU. The three bill-mandated languages
(EN/HI/MR) always back the compliance sections. Language is a per-clinic
toggle in the admin panel.

## 5. Mobile-first & accessible
Every layout is responsive from 320px. WCAG-AA contrast, semantic HTML,
keyboard-navigable forms. Appointment booking must work on a phone.

## 6. Pragmatic, dependency-light stack
Next.js (App Router) + TypeScript + Tailwind. File-based JSON store (no native
builds) so it runs anywhere. Cookie sessions, scrypt passwords. No external
services required to demo.

## 7. Verifiable
`npm run build` must pass. Each public site and each admin must render. Seed 10
demo clinics (one per theme) so all 10 designs are visible immediately.
