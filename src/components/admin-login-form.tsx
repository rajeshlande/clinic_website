import type { Clinic } from "@/lib/types";

export default function AdminLoginForm({ clinic, next, error }: { clinic: Clinic; next?: string; error?: string }) {
  const input = "mt-2 w-full rounded-theme border border-line bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
  return (
    <form action="/api/admin/login" method="post" className="rounded-theme border border-line bg-surface p-6 shadow-theme sm:p-8">
      <input type="hidden" name="clinicId" value={clinic.slug} />
      {next && <input type="hidden" name="next" value={next} />}
      <div className="mb-6"><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Clinic administration</div><h1 className="mt-2 text-3xl font-bold">Welcome back</h1><p className="mt-2 text-sm text-muted">Sign in to configure {clinic.name}.</p></div>
      <label className="block text-xs font-semibold text-muted">Username<input className={input} name="username" defaultValue="admin" autoComplete="username" required /></label>
      <label className="mt-5 block text-xs font-semibold text-muted">Password<input className={input} name="password" type="password" defaultValue="demo1234" autoComplete="current-password" required /></label>
      {error && <div role="alert" className="mt-4 rounded-theme border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <button className="mt-6 w-full rounded-theme bg-brand px-4 py-3 text-sm font-bold text-[rgb(var(--c-bg))] shadow-theme" type="submit">Sign in to dashboard</button>
      <div className="mt-5 rounded-theme border border-line bg-bg p-3 text-xs leading-5 text-muted"><strong className="text-ink">Demo access:</strong> username <code className="text-brand">admin</code> · password <code className="text-brand">demo1234</code></div>
    </form>
  );
}
