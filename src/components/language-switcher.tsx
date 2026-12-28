"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LANG_META, type Lang } from "@/lib/types";

export default function LanguageSwitcher({ lang, languages }: { lang: Lang; languages: Lang[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function change(next: Lang) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", next);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Choose language</span>
      <span className="pointer-events-none absolute left-3 text-sm" aria-hidden="true">🌐</span>
      <select
        value={lang}
        onChange={(event) => change(event.target.value as Lang)}
        className="h-10 appearance-none rounded-full border border-line bg-surface pl-9 pr-8 text-xs font-semibold text-ink outline-none transition focus:border-brand"
      >
        {languages.map((language) => (
          <option key={language} value={language}>{LANG_META[language].native} · {LANG_META[language].label}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 text-[10px] text-muted" aria-hidden="true">▼</span>
    </label>
  );
}
