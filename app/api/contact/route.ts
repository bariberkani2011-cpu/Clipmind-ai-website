import { NextResponse } from "next/server";
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim(), mail = String(b?.email ?? "").trim(), msg = String(b?.message ?? "").trim();
  if (name.length < 2 || name.length > 80 || !email.test(mail) || msg.length < 10 || msg.length > 2000)
    return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ error: "Contact delivery is not configured yet." }, { status: 501 });
  const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: `ClipMind contact\n${name} <${mail}>\n${msg}` }) });
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Delivery failed." }, { status: 502 });
}
