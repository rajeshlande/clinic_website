import { ALL_LANGS, type Clinic, type Lang } from "./types";

export function resolveLanguage(clinic: Clinic, requested?: string | string[]): Lang {
  const value = Array.isArray(requested) ? requested[0] : requested;
  if (value && (ALL_LANGS as string[]).includes(value) && clinic.enabledLanguages.includes(value as Lang)) {
    return value as Lang;
  }
  if (clinic.enabledLanguages.includes(clinic.defaultLanguage)) return clinic.defaultLanguage;
  return clinic.enabledLanguages.includes("en") ? "en" : clinic.enabledLanguages[0] || "en";
}

export function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
