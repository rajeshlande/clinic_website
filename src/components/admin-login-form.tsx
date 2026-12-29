"use client";

import { useState, type FormEvent } from "react";
import type { Clinic } from "@/lib/types";

export default function AdminLoginForm({ clinic, next, error: initialError }: { clinic: Clinic; next?: string; error?: string }) {
  const [error, setError] = useState(initialError || "");
  const [pending, setPending] = useState(false);
  const input = "mt-2 w-full rounded-theme border border-line bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const destination = next && next.startsWith("/") && !next.startsWith("//")
      ? next
      : `/c/${clinic.slug}/admin`;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicId: String(data.get("clinicId") || ""),
          username: String(data.get("username") || ""),
          password: String(data.get("password") || ""),
          next: String(data.get("next") || ""),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Login failed");
        return;
      }
      window.location.assign(destination);
    } catch {
      // Native form submission is a fallback for browsers that block fetch
      // or CORS in an embedded preview.
      form.submit();
    } finally {
      setPending(false);
    }
  }

  return (
    <form action="/api/admin/login" method="post" onSubmit={submit} className="rounded-theme border border-line bg-surface p-6 shadow-theme sm:p-8">
      <input type="hidden" name="clinicId" value={clinic.slug} />
      {next && <input type="hidden" name="next" value={next} />}
      <div className="mb-6"><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Clinic administration</div><h1 className="mt-2 text-3xl font-bold">Welcome back</h1><p className="mt-2 text-sm text-muted">Sign in to configure {clinic.name}.</p></div>
      <label className="block text-xs font-semibold text-muted">Username<input className={input} name="username" defaultValue="admin" autoComplete="username" required /></label>
      <label className="mt-5 block text-xs font-semibold text-muted">Password<input className={input} name="password" type="password" defaultValue="demo1234" autoComplete="current-password" required /></label>
      {error && <div role="alert" className="mt-4 rounded-theme border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <button disabled={pending} className="mt-6 w-full rounded-theme bg-brand px-4 py-3 text-sm font-bold text-[rgb(var(--c-bg))] shadow-theme disabled:opacity-50" type="submit">{pending ? "Signing in…" : "Sign in to dashboard"}</button>
      <div className="mt-5 rounded-theme border border-line bg-bg p-3 text-xs leading-5 text-muted"><strong className="text-ink">Demo access:</strong> username <code className="text-brand">admin</code> · password <code className="text-brand">demo1234</code></div>
    </form>
  );
}
