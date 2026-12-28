"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Clinic } from "@/lib/types";

export default function AdminLoginForm({ clinic, next }: { clinic: Clinic; next?: string }) {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clinicId: clinic.slug, username, password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login failed");
      router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : `/c/${clinic.slug}/admin`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setPending(false);
    }
  }

  const input = "mt-2 w-full rounded-theme border border-line bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
  return (
    <form onSubmit={submit} className="rounded-theme border border-line bg-surface p-6 shadow-theme sm:p-8">
      <div className="mb-6"><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Clinic administration</div><h1 className="mt-2 text-3xl font-bold">Welcome back</h1><p className="mt-2 text-sm text-muted">Sign in to configure {clinic.name}.</p></div>
      <label className="block text-xs font-semibold text-muted">Username<input className={input} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required /></label>
      <label className="mt-5 block text-xs font-semibold text-muted">Password<input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>
      {error && <div role="alert" className="mt-4 rounded-theme border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <button disabled={pending} className="mt-6 w-full rounded-theme bg-brand px-4 py-3 text-sm font-bold text-[rgb(var(--c-bg))] shadow-theme disabled:opacity-50" type="submit">{pending ? "Signing in…" : "Sign in to dashboard"}</button>
      <div className="mt-5 rounded-theme border border-line bg-bg p-3 text-xs leading-5 text-muted"><strong className="text-ink">Demo access:</strong> username <code className="text-brand">admin</code> · password <code className="text-brand">demo1234</code></div>
    </form>
  );
}
