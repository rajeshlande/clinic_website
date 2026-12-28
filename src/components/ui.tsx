import Link from "next/link";
import type { ReactNode } from "react";
import type { ThemeDescriptor } from "@/lib/types";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-px mx-auto w-full max-w-[1240px] ${className}`}>{children}</div>;
}

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold tracking-wide text-brand ${className}`}>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">{eyebrow}</div>}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const variants = {
    primary: "bg-brand text-[rgb(var(--c-bg))] shadow-theme hover:-translate-y-0.5 hover:bg-brand-dark",
    secondary: "border border-line bg-surface text-ink hover:border-brand hover:text-brand",
    ghost: "text-brand hover:bg-surface",
  };
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-theme px-5 py-3 text-sm font-bold transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ClinicMark({ name, compact = false }: { name: string; compact?: boolean }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-theme bg-brand text-[rgb(var(--c-bg))] shadow-theme">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && <span className="max-w-[190px] truncate font-head text-lg font-bold leading-tight">{name}</span>}
      <span className="sr-only">{initials}</span>
    </span>
  );
}

export function Motif({ theme }: { theme: ThemeDescriptor }) {
  const common = "absolute inset-0 h-full w-full text-brand";
  if (theme.motif === "grid") {
    return (
      <div className="motif opacity-[0.12]" aria-hidden="true">
        <svg className={common} width="100%" height="100%">
          <defs><pattern id={`grid-${theme.id}`} width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs>
          <rect width="100%" height="100%" fill={`url(#grid-${theme.id})`} />
        </svg>
      </div>
    );
  }
  if (theme.motif === "dots") {
    return (
      <div className="motif opacity-[0.16]" aria-hidden="true">
        <svg className={common} width="100%" height="100%">
          <defs><pattern id={`dots-${theme.id}`} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="currentColor" /></pattern></defs>
          <rect width="100%" height="100%" fill={`url(#dots-${theme.id})`} />
        </svg>
      </div>
    );
  }
  if (theme.motif === "mandala") {
    return (
      <div className="motif opacity-[0.1]" aria-hidden="true">
        <svg className="absolute -right-24 -top-24 h-[420px] w-[420px] text-brand" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="76" stroke="currentColor" /><circle cx="100" cy="100" r="54" stroke="currentColor" /><circle cx="100" cy="100" r="30" stroke="currentColor" />
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M100 12v176" stroke="currentColor" transform={`rotate(${i * 15} 100 100)`} />)}
        </svg>
      </div>
    );
  }
  if (theme.motif === "leaf") {
    return (
      <div className="motif opacity-[0.13]" aria-hidden="true">
        <svg className="absolute -left-16 bottom-0 h-[360px] w-[360px] text-brand" viewBox="0 0 200 200" fill="none"><path d="M25 175C35 75 95 25 175 25c-5 80-55 140-150 150Z" fill="currentColor" /><path d="M35 165 155 45M75 125l-5-55M105 95l50 5" stroke="rgb(var(--c-bg))" strokeWidth="5" strokeLinecap="round" /></svg>
      </div>
    );
  }
  if (theme.motif === "blob") {
    return <div className="motif opacity-[0.16]" aria-hidden="true"><div className="absolute -right-20 top-10 h-80 w-80 rounded-[45%_55%_60%_40%] bg-brand blur-2xl" /><div className="absolute -left-24 bottom-0 h-64 w-64 rounded-[60%_40%_45%_55%] bg-accent blur-3xl" /></div>;
  }
  if (theme.motif === "wave") {
    return <div className="motif opacity-[0.13]" aria-hidden="true"><svg className="absolute bottom-0 left-0 h-40 w-full text-brand" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60C150 0 250 120 400 60S650 0 800 60s250 60 400 0v60H0Z" fill="currentColor" /></svg></div>;
  }
  return null;
}
