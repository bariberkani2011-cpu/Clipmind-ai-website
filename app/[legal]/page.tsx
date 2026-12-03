import { notFound } from "next/navigation";
export function generateStaticParams() { return [{ legal: "privacy" }, { legal: "terms" }]; }
export default function Legal({ params }: { params: { legal: string } }) {
  const t = params.legal === "privacy" ? "Privacy Policy" : params.legal === "terms" ? "Terms of Service" : null;
  if (!t) notFound();
  return <main className="mx-auto max-w-2xl px-6 py-24"><a href="/" className="text-aqua">← ClipMind AI</a>
    <h1 className="mt-6 font-display text-3xl font-semibold">{t}</h1>
    <p className="mt-4 text-slate-400">Replace this text with your {t.toLowerCase()} (have it reviewed by a legal professional before launch).</p></main>;
}
