import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// Talep iki yere yazılır: MonetionPro gelen kutusu (asıl) ve sitenin kendi veritabanı (yedek).
const MONETION = process.env.MONICHAT_URL || "https://monetionpro.com";
const KOK = "https://www.pilatestopu.com";
const satir = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

const sayac = new Map<string, { n: number; t: number }>();
function cokMu(ip: string) {
  const s = Date.now(), k = sayac.get(ip);
  if (sayac.size > 5000) sayac.clear();
  if (!k || s - k.t > 600_000) { sayac.set(ip, { n: 1, t: s }); return false; }
  return ++k.n > 8;
}
/** 0532…, 532…, +90532… → +90532…; geçersizse null. */
function telefonDuzelt(h: string): string | null {
  const r = h.replace(/\D/g, "");
  const t = r.replace(/^(0090|90|0)(?=\d{10}$)/, "");
  if (/^[2-5]\d{9}$/.test(t)) return "+90" + t;
  return h.trim().startsWith("+") && r.length >= 9 && r.length <= 15 ? "+" + r : null;
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Form okunamadı." }, { status: 400 });
  if (satir(b.site, 10)) return NextResponse.json({ ok: true }); // robot tuzağı
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "yok";
  if (cokMu(ip)) return NextResponse.json({ error: "Kısa sürede çok fazla talep geldi. Birkaç dakika sonra tekrar dene." }, { status: 429 });
  const ad = satir(b.ad, 80), sehir = satir(b.sehir, 60), telefon = telefonDuzelt(satir(b.telefon, 24)), eposta = satir(b.eposta, 120).toLowerCase();
  if (ad.length < 2) return NextResponse.json({ error: "Adını yaz." }, { status: 400 });
  if (!telefon) return NextResponse.json({ error: "Telefonu 05xx xxx xx xx şeklinde yaz." }, { status: 400 });
  if (eposta && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) return NextResponse.json({ error: "E-posta adresini kontrol et." }, { status: 400 });
  const tur = satir(b.tur, 60) || "Talep", urun = satir(b.urun, 100), sayfa = satir(b.sayfa, 160);
  const detay: [string, string][] = (Array.isArray(b.detay) ? b.detay : []).slice(0, 30).filter(Array.isArray).map((d: unknown[]) => [satir(d[0], 50), String(d[1] ?? "").trim().slice(0, 700)] as [string, string]).filter((d: [string, string]) => d[0] && d[1]);
  const not = String(b.not ?? "").trim().slice(0, 700);
  const mesaj = [tur + (urun ? `: ${urun}` : ""), sehir && `Şehir: ${sehir}`, ...detay.map(([k, v]) => `${k}: ${v}`), not && `Not: ${not}`, sayfa && `Sayfa: ${sayfa}`].filter(Boolean).join("\n").slice(0, 4500);
  const baslik = [tur, urun, sehir].filter(Boolean).join(" · ").slice(0, 150);
  const ticari = /almak|satmak|toptan/i.test(tur);

  const [mc, sb] = await Promise.allSettled([
    fetch(`${MONETION}/api/monichat/v1/widget/lead`, {
      method: "POST", signal: AbortSignal.timeout(8000), cache: "no-store",
      headers: { "Content-Type": "application/json", Origin: KOK, ...(process.env.MONICHAT_SK ? { Authorization: `Bearer ${process.env.MONICHAT_SK}` } : {}) },
      body: JSON.stringify({ k: "pk_pilatestopu_web", name: ad, message: mesaj, phone: telefon, channel: "phone", handle: telefon, ...(eposta ? { email: eposta } : {}), topic: ticari ? "ready" : "general", title: baslik, interest: urun || tur, country: "TR", lang: "tr", page: KOK + (sayfa.startsWith("/") ? sayfa : "/") }),
    }).then((r) => { if (!r.ok) throw new Error("monetion " + r.status); }),
    supabase.from("contact_messages").insert({ name: ad, phone: telefon, email: eposta, subject: baslik, message: mesaj }).then(({ error }) => { if (error) throw new Error("supabase " + error.code); }),
  ]);
  for (const x of [mc, sb]) if (x.status === "rejected") console.error("talep:", x.reason instanceof Error ? x.reason.message : "hata");
  if (mc.status === "rejected" && sb.status === "rejected") return NextResponse.json({ error: "Talep kaydedilemedi. Biraz sonra tekrar dene." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
