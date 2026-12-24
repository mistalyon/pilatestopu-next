import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const kisa = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Form okunamadı." }, { status: 400 });
  if (kisa(b.site, 10)) return NextResponse.json({ ok: true }); // robot tuzağı
  const ad = kisa(b.ad, 80), telefon = kisa(b.telefon, 20), sehir = kisa(b.sehir, 40);
  if (!ad || !sehir) return NextResponse.json({ error: "Adını ve şehrini yaz." }, { status: 400 });
  if (telefon.replace(/\D/g, "").length < 10) return NextResponse.json({ error: "Telefon numarasını alan koduyla yaz." }, { status: 400 });
  const { error } = await supabase.from("contact_messages").insert({
    name: ad, phone: telefon, email: "",
    subject: `Ürün talebi: ${kisa(b.tur, 40)} - ${kisa(b.urun, 80)}`,
    message: `Şehir: ${sehir}\nNot: ${kisa(b.not, 500) || "-"}\nSayfa: ${kisa(b.sayfa, 120)}`,
  });
  if (error) {
    console.error("talep kaydedilemedi", error.code);
    return NextResponse.json({ error: "Talep kaydedilemedi. Biraz sonra tekrar dene." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
