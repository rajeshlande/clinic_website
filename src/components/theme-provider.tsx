import type { CSSProperties, ReactNode } from "react";
import type { ThemeDescriptor } from "@/lib/types";

export default function ThemeProvider({
  theme,
  children,
  className = "",
}: {
  theme: ThemeDescriptor;
  children: ReactNode;
  className?: string;
}) {
  const style = {
    "--c-brand": theme.colors.brand,
    "--c-brand-dark": theme.colors.brandDark,
    "--c-accent": theme.colors.accent,
    "--c-bg": theme.colors.bg,
    "--c-surface": theme.colors.surface,
    "--c-ink": theme.colors.ink,
    "--c-muted": theme.colors.muted,
    "--c-line": theme.colors.line,
    "--font-head": theme.fonts.head,
    "--font-body": theme.fonts.body,
    "--radius": theme.radius,
    "--shadow": theme.shadow,
    "--shadow-lg": theme.shadowLg,
  } as CSSProperties;

  return (
    <div className={`min-h-screen bg-bg text-ink ${className}`} style={style}>
      {children}
    </div>
  );
}
