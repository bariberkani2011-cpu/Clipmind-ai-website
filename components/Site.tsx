"use client";
import { useEffect, useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Search, Scissors, Smartphone, Captions, Languages, Zap, Layers, Download, Menu, X, ChevronDown, Play, Link2, Monitor } from "lucide-react";
import { WINDOWS, ANDROID, isReady, type Download as Dl } from "@/lib/downloads";

const NAV = [["Home", "#top"], ["Features", "#features"], ["How It Works", "#how"], ["Download", "#download"], ["FAQ", "#faq"]];
const FEATURES = [
  [Search, "AI Viral Moment Detection", "Scans the whole transcript and picks moments with a strong hook."],
  [Scissors, "Automatic Clip Extraction", "Cuts each moment into its own independent clip."],
  [Smartphone, "Smart Vertical Reframing", "Converts to 9:16 and keeps the speaker in frame."],
  [Captions, "AI Subtitles", "Synchronized captions generated from the audio."],
  [Languages, "English Translation", "Translate spoken content into English when needed."],
  [Layers, "Multiple Clip Generation", "Several Shorts from a single long video."],
  [Download, "Preview and Export", "Review every clip, then export it."],
] as const;
const FAQ = [
  ["What is ClipMind AI?", "ClipMind AI turns long videos into several vertical Shorts: it finds strong moments, cuts them, reframes to 9:16 and adds subtitles."],
  ["How does AI find interesting moments?", "It transcribes the video, then analyzes the content for hooks, key points and emotional peaks. Results depend on the source video and are not guaranteed to go viral."],
  ["Can I use YouTube links?", "Yes. Paste a YouTube URL and ClipMind AI processes it."],
  ["Can I upload my own videos?", "Yes. Upload a file from your device."],
  ["Does it generate subtitles?", "Yes, synchronized subtitles are added to every clip."],
  ["Can it translate videos?", "Yes. Spoken content can be translated into English."],
  ["Is ClipMind AI free to download?", "Yes. The Windows version is free to download. Which AI features and usage limits apply depends on how the app is configured."],
  ["How do I install the Windows version?", "Download the ZIP package, extract it to a folder, and launch the app from there. It is a ZIP package, not an EXE installer."],
  ["Is there an Android version?", "An Android APK is coming soon. The download button stays disabled until it is released."],
  ["What video formats are supported?", "Common formats such as MP4, MOV and WebM. Edit this answer to match your engine's exact support."],
];
const CAPS = ["This is the part", "nobody talks about", "and it changes", "everything."];

function Logo() {
  return <a href="#top" className="flex items-center gap-2 font-display font-semibold" aria-label="ClipMind AI home">
    <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs><path d="M16 14h18a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10H16z" fill="none" stroke="url(#lg)" strokeWidth="6" strokeLinejoin="round" /><path d="M44 29l12-7v20l-12-7z" fill="url(#lg)" /></svg>ClipMind AI</a>;
}
const Btn = ({ href, children, ghost, onClick }: { href?: string; children: React.ReactNode; ghost?: boolean; onClick?: () => void }) => {
  const c = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${ghost ? "glass hover:bg-white/10" : "grad text-white shadow-[0_0_30px_-6px_#8b5cf6] hover:brightness-110"}`;
  const ext = !!href && href.startsWith("http");
  return href ? <a href={href} className={c} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a> : <button onClick={onClick} className={c}>{children}</button>;
};

function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
      <Logo />
      <ul className="hidden items-center gap-7 text-sm text-slate-300 md:flex">{NAV.map(([l, h]) => <li key={h}><a href={h} className="hover:text-white">{l}</a></li>)}</ul>
      <div className="hidden items-center gap-4 md:flex"><Btn href="#download">Download</Btn></div>
      <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    {open && <div className="border-t border-white/5 bg-ink px-5 pb-5 md:hidden">
      {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 text-slate-200">{l}</a>)}
      <div className="mt-2" onClick={() => setOpen(false)}><Btn href="#download">Download</Btn></div></div>}
  </header>;
}

function HeroPreview() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % CAPS.length), 1400); return () => clearInterval(t); }, []);
  const marks = [[12, 9], [38, 12], [64, 8], [82, 10]];
  return <div className="glass relative mx-auto mt-16 max-w-4xl rounded-3xl p-5 shadow-[0_0_80px_-20px_#6d28d9]" aria-label="Animated product preview (illustration)">
    <div className="rounded-xl bg-navy p-4">
      <div className="mb-2 flex items-center gap-2 text-xs text-slate-400"><Play size={12} /> long-interview.mp4 · analyzing…</div>
      <div className="relative h-14 overflow-hidden rounded-lg bg-white/5">
        {marks.map(([l, w], k) => <div key={k} className="grad absolute inset-y-2 rounded opacity-80" style={{ left: `${l}%`, width: `${w}%` }} />)}
        <div className="scan absolute inset-y-0 w-0.5 bg-aqua shadow-[0_0_12px_#22d3ee]" />
      </div>
    </div>
    <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {marks.map((_, k) => <motion.div key={k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.18 }}
        className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-violet/30 via-navy to-volt/30">
        <span className="absolute left-2 top-2 rounded-full bg-black/50 px-2 py-0.5 text-[10px]">Clip {k + 1}</span>
        <p className="absolute inset-x-2 bottom-6 text-center font-display text-sm font-bold leading-tight">{CAPS[(i + k) % CAPS.length]}</p>
      </motion.div>)}
    </div>
  </div>;
}

function Demo() {
  const [url, setUrl] = useState(""); const [p, setP] = useState<number | null>(null); const [err, setErr] = useState("");
  useEffect(() => { if (p === null || p >= 100) return; const t = setTimeout(() => setP(Math.min(100, p + 5)), 120); return () => clearTimeout(t); }, [p]);
  const run = (e: FormEvent) => { e.preventDefault(); if (!/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(url)) { setErr("Enter a valid YouTube link, e.g. https://youtu.be/…"); return; } setErr(""); setP(0); };
  return <section id="demo" className="mx-auto max-w-5xl px-5 py-24">
    <h2 className="font-display text-3xl font-semibold sm:text-4xl">See the workflow</h2>
    <p className="mt-3 max-w-xl text-slate-400">An interactive mock-up of the app. This demo only simulates progress; no video is processed here.</p>
    <div className="glass mt-8 rounded-3xl p-5 sm:p-8">
      <form onSubmit={run} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <label className="flex flex-1 items-center gap-2 rounded-full border border-white/10 bg-navy px-4"><Link2 size={16} className="text-aqua" /><span className="sr-only">YouTube URL</span>
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Paste a YouTube URL" className="w-full bg-transparent py-3 text-sm outline-none" aria-invalid={!!err} /></label>
        <Btn onClick={() => {}}>Find Viral Moments</Btn>
      </form>
      <p className="mt-2 text-xs text-slate-500">the app also accepts uploaded videos</p>
      {err && <p role="alert" className="mt-2 text-sm text-rose-400">{err}</p>}
      {p !== null && <div className="mt-6"><div className="mb-1 flex justify-between text-xs text-slate-400"><span>{p < 100 ? "Analyzing (simulated)…" : "Done (simulated)"}</span><span>{p}%</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100}><div className="grad h-full transition-all" style={{ width: `${p}%` }} /></div></div>}
      {p === 100 && <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">{[1, 2, 3, 4].map((n) => <div key={n} className="rounded-2xl border border-white/10 bg-navy p-3">
        <div className="aspect-[9/16] rounded-xl bg-gradient-to-b from-violet/30 to-volt/30" /><p className="mt-2 text-xs text-slate-400">Sample clip {n}</p>
        <a href="#download" className="mt-2 block rounded-full bg-white/10 py-1.5 text-center text-xs hover:bg-white/20">Get the app</a></div>)}</div>}
    </div>
  </section>;
}

function DlCard({ d, Icon, note }: { d: Dl; Icon: typeof Monitor; note: string }) {
  const ready = isReady(d);
  const facts = [d.platform, `${d.format} package`, "Free download", d.version && `Version ${d.version}`, d.size].filter(Boolean) as string[];
  return <div className={`glass flex flex-col rounded-3xl p-7 ${ready ? "border-violet/60 shadow-[0_0_60px_-20px_#8b5cf6]" : ""}`}>
    <div className="flex items-center justify-between"><span className="grad inline-flex rounded-2xl p-3"><Icon size={26} /></span>
      {!ready && <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300">Coming Soon</span>}</div>
    <h3 className="mt-5 font-display text-xl font-semibold">{d.label}</h3>
    <ul className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">{facts.map((f) => <li key={f} className="rounded-full bg-white/10 px-3 py-1">{f}</li>)}</ul>
    {d.fileName && <p className="mt-3 break-all text-xs text-slate-500">{d.fileName}</p>}
    <p className="mt-3 flex-1 text-sm text-slate-400">{note}</p>
    <div className="mt-6">{ready
      ? <Btn href={d.url!}>{d.id === "windows" ? "Download for Windows (ZIP)" : "Download for Android (APK)"}</Btn>
      : <button disabled aria-disabled="true" className="cursor-not-allowed rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-500">Android APK — Coming Soon</button>}</div>
  </div>;
}

function Downloads() {
  return <section id="download" className="mx-auto max-w-5xl px-5 py-24">
    <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">Download ClipMind AI</h2>
    <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">Free to download. The Windows version is a ZIP package: extract it, then launch the app.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      <DlCard d={WINDOWS} Icon={Monitor} note="Opens the official download page in a new tab." />
      <DlCard d={ANDROID} Icon={Smartphone} note="The Android APK has not been released yet." />
    </div>
  </section>;
}

function About() {
  return <section id="about" className="mx-auto max-w-3xl px-5 py-24 text-center">
    <h2 className="font-display text-3xl font-semibold sm:text-4xl">About ClipMind AI</h2>
    <p className="mx-auto mt-4 max-w-xl text-slate-400">ClipMind AI helps creators turn long videos into vertical Shorts: it finds engaging moments, reframes them to 9:16 and adds synchronized subtitles.</p>
    <p className="mt-6 text-sm text-slate-500">ClipMind AI is created and developed by <span className="text-slate-300">Bari Berkani</span>.</p>
  </section>;
}

function Contact() {
  const [s, setS] = useState<"idle" | "sending" | "ok" | "err">("idle"); const [e, setE] = useState<Record<string, string>>({}); const [note, setNote] = useState("");
  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault(); const f = Object.fromEntries(new FormData(ev.currentTarget)) as Record<string, string>; const er: Record<string, string> = {};
    if ((f.name || "").trim().length < 2) er.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email || "")) er.email = "Enter a valid email.";
    if ((f.message || "").trim().length < 10) er.message = "Write at least 10 characters.";
    setE(er); if (Object.keys(er).length) return;
    setS("sending"); const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }); const d = await r.json().catch(() => ({}));
    if (r.ok) setS("ok"); else { setS("err"); setNote(d.error || "Something went wrong."); }
  };
  const field = "mt-1 w-full rounded-xl border border-white/10 bg-navy px-4 py-3 text-sm outline-none focus:border-aqua";
  return <section id="contact" className="mx-auto max-w-xl px-5 py-24">
    <h2 className="font-display text-3xl font-semibold">Contact us</h2>
    {s === "ok" ? <p role="status" className="mt-6 text-aqua">Message sent. We will reply by email.</p> :
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {["name", "email"].map((k) => <div key={k}><label htmlFor={k} className="text-sm capitalize">{k}</label><input id={k} name={k} type={k === "email" ? "email" : "text"} className={field} aria-invalid={!!e[k]} />{e[k] && <p role="alert" className="mt-1 text-xs text-rose-400">{e[k]}</p>}</div>)}
        <div><label htmlFor="message" className="text-sm">Message</label><textarea id="message" name="message" rows={4} className={field} aria-invalid={!!e.message} />{e.message && <p role="alert" className="mt-1 text-xs text-rose-400">{e.message}</p>}</div>
        <button disabled={s === "sending"} className="grad rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60">{s === "sending" ? "Sending…" : "Send message"}</button>
        {s === "err" && <p role="alert" className="text-sm text-amber-300">{note}</p>}
      </form>}
  </section>;
}

export default function Site() {
  const [open, setOpen] = useState<number | null>(0);
  return <div id="top">
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(109,40,217,.35),transparent),radial-gradient(40%_30%_at_90%_20%,rgba(34,211,238,.12),transparent)]" />
    <Nav />
    <main>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-36 text-center">
        <h1 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-6xl">Turn Long Videos Into <span className="grad-text">Amazing Shorts With AI.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-slate-300">Let ClipMind AI discover engaging moments, create vertical clips, and generate synchronized subtitles automatically.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Btn href={WINDOWS.url!}>Download ClipMind AI — FREE</Btn><Btn href="#features" ghost>Explore Features</Btn></div>
        <p className="mt-3 text-xs text-slate-500">Windows x64 · ZIP package · Android coming soon</p>
        <HeroPreview />
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {[[Search, "Automated video analysis"], [Zap, "Smart moment detection"], [Layers, "Multiple clips from one video"], [Smartphone, "Ready-to-publish vertical format"]].map(([I, t]) => { const Ic = I as typeof Search; return <div key={t as string} className="glass flex items-center gap-3 rounded-2xl p-5"><Ic className="text-aqua" size={22} /><span className="text-sm font-medium">{t as string}</span></div>; })}
      </section>
      <section id="features" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Everything between a long video and a finished Short</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{FEATURES.map(([Ic, t, d]) => <div key={t} className="glass rounded-2xl p-6 transition hover:border-violet/50">
          <span className="grad inline-flex rounded-xl p-2.5"><Ic size={20} /></span><h3 className="mt-4 font-display font-semibold">{t}</h3><p className="mt-2 text-sm text-slate-400">{d}</p></div>)}</div>
      </section>
      <section id="how" className="mx-auto max-w-5xl px-5 py-24">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">How it works</h2>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
          <div aria-hidden className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-gradient-to-r from-violet via-volt to-aqua md:block" />
          {[["Upload or Paste", "Add a YouTube link or a video file."], ["AI Analyzes", "The full video is transcribed and scored."], ["AI Creates Clips", "Best moments become 9:16 clips with subtitles."], ["Preview and Download", "Review each clip, then download or publish."]].map(([t, d], k) => <li key={t} className="relative">
            <span className="grad relative flex h-10 w-10 items-center justify-center rounded-full font-semibold">{k + 1}</span><h3 className="mt-4 font-display font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-400">{d}</p></li>)}
        </ol>
      </section>
      <Demo />
      <Downloads />
      <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">FAQ</h2>
        <div className="mt-8 space-y-3">{FAQ.map(([q, a], k) => <div key={q} className="glass rounded-2xl">
          <h3><button id={`fq${k}`} aria-expanded={open === k} aria-controls={`fa${k}`} onClick={() => setOpen(open === k ? null : k)} className="flex w-full items-center justify-between p-5 text-left font-medium">{q}<ChevronDown className={`transition ${open === k ? "rotate-180" : ""}`} size={18} /></button></h3>
          {open === k && <p id={`fa${k}`} role="region" aria-labelledby={`fq${k}`} className="px-5 pb-5 text-sm text-slate-400">{a}</p>}</div>)}</div>
      </section>
      <About />
      <Contact />
      <section className="px-5 py-24 text-center"><div className="glass mx-auto max-w-3xl rounded-3xl p-10 sm:p-14">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Stop Editing for Hours. Start Creating Smarter.</h2>
        <p className="mt-4 text-slate-300">Let AI handle the editing while you focus on creating content.</p><div className="mt-8"><Btn href="#download">Download Free for Windows</Btn></div></div></section>
    </main>
    <footer className="border-t border-white/5 px-5 py-12"><div className="mx-auto flex max-w-6xl flex-col gap-8 text-sm text-slate-400 md:flex-row md:justify-between">
      <div><Logo /><p className="mt-3">© 2026 ClipMind AI. All Rights Reserved.</p><p className="mt-3 border-t border-white/10 pt-3 text-slate-300">Created by <span className="grad-text font-medium">Bari Berkani</span></p><p className="mt-1 text-xs text-slate-500">Designed &amp; Developed by Bari Berkani</p></div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">{[["Features", "#features"], ["Download", "#download"], ["Support", "#contact"], ["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"]].map(([l, h]) => <a key={h} href={h} className="hover:text-white">{l}</a>)}</nav></div></footer>
  </div>;
}
