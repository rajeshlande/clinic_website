"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Clinic } from "@/lib/types";

export default function CloneForm({ clinic }: { clinic: Clinic }) {
  const router = useRouter();
  const [name, setName] = useState(`${clinic.name} — New Branch`);
  const [slug, setSlug] = useState(`${clinic.slug}-branch`);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/clone/${clinic.slug}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ newName: name, newSlug: slug }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not clone site");
      router.push(`/c/${data.clinic.slug}/admin/login`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not clone site");
    } finally {
      setPending(false);
    }
  }

  return <form onSubmit={submit} className="max-w-xl rounded-theme border border-line bg-bg p-6 shadow-theme sm:p-8"><div className="text-4xl">⧉</div><h2 className="mt-4 text-2xl font-bold">Copy this website</h2><p className="mt-2 text-sm leading-6 text-muted">Creates a new clinic with the same theme, services, compliance content and booking settings. You can then reconfigure every detail.</p><div className="mt-6 grid gap-4"><label className="text-xs font-semibold text-muted">New clinic name<input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-3 text-sm text-ink outline-none focus:border-brand" /></label><label className="text-xs font-semibold text-muted">New URL slug<input required pattern="[a-z0-9-]+" value={slug} onChange={(event) => setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-3 text-sm text-ink outline-none focus:border-brand" /><span className="mt-2 block font-normal">Public URL: /c/{slug || "your-slug"}</span></label></div>{error && <div role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}<button disabled={pending} className="mt-6 w-full rounded-theme bg-brand px-4 py-3 text-sm font-bold text-[rgb(var(--c-bg))] shadow-theme disabled:opacity-50" type="submit">{pending ? "Creating copy…" : "Create my cloned website"}</button><p className="mt-4 text-xs leading-5 text-muted">The new clinic starts with demo admin access: <strong>admin / demo1234</strong>. Change it before a production launch.</p></form>;
}
