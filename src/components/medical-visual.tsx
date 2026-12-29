import type { ThemeDescriptor } from "@/lib/types";

const photos: Record<string, string> = {
  "arogya-minimal": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  "ayush-heritage": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
  "meditech-neon": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80",
  greencare: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80",
  boldcare: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  serene: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1200&q=80",
  trustcorp: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80",
  neobrutal: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
  familywarm: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
  luxecare: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
};

export default function MedicalVisual({ theme, clinicName, compact = false }: { theme: ThemeDescriptor; clinicName: string; compact?: boolean }) {
  const photo = photos[theme.id] ?? photos["arogya-minimal"];
  return (
    <div className={`relative isolate overflow-hidden rounded-theme shadow-theme-lg ${compact ? "min-h-[280px]" : "min-h-[360px] sm:min-h-[480px]"}`}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(145deg, rgb(var(--c-brand) / .18), rgb(var(--c-ink) / .72)), url("${photo}")` }}
        role="img"
        aria-label={`${clinicName} care team`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <svg className="absolute right-5 top-5 h-20 w-20 text-white/80" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="2" strokeDasharray="4 7" />
        <path d="M50 28v44M28 50h44" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <div className="absolute inset-x-5 bottom-5 rounded-theme border border-white/25 bg-black/35 p-4 text-white backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-[rgb(var(--c-bg))] font-bold">✓</span>
          <div><div className="text-sm font-bold">Care, without the wait</div><div className="mt-0.5 text-xs text-white/75">Online booking · Multilingual support</div></div>
        </div>
      </div>
    </div>
  );
}
