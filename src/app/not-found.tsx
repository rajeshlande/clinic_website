import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-slate-50 px-5 text-center text-slate-950"><div><div className="text-6xl">🩺</div><h1 className="mt-5 text-4xl font-bold">We could not find that clinic</h1><p className="mt-3 text-sm text-slate-500">The link may be incorrect, or the clinic has not been created yet.</p><Link href="/" className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white">Explore the 10 designs →</Link></div></main>;
}
