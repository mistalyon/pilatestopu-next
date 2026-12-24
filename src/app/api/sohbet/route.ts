import { NextResponse } from "next/server";
import { cevapla } from "@/lib/bot";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const m = String(b?.mesaj ?? "").slice(0, 400).trim();
  if (!m) return NextResponse.json({ error: "Boş mesaj" }, { status: 400 });
  return NextResponse.json(cevapla(m, String(b?.sayfa ?? "").slice(0, 120)));
}
