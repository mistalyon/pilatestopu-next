"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Art from "@/components/urun/Art";
import type { Art as ArtTur } from "@/lib/urunler";
import type { AkisAdi } from "@/lib/sohbet-ac";
import type { Cevap, Kart } from "@/lib/bot";
import { ILLER, sadelestir } from "@/lib/iller";
import { AKIS, type Adim } from "./akislar";
import type { Istek } from "./Sohbet";

type Cip = NonNullable<Cevap["cip"]>[number];
type Mesaj = { ben?: boolean; m: string; kart?: Kart[]; cip?: Cip[] };
type Durum = { mesaj: Mesaj[]; akis: AkisAdi | null; adim: number; c: Record<string, string>; bilgi: Record<string, string> };
const ANAHTAR = "sohbet-v1";
const BAS: Cip[] = [{ ad: "Hangi top bana uygun?", soru: "Hangi top" }, { ad: "Ürün alacağım", akis: "al" }, { ad: "Aletimi satacağım", akis: "sat" }, { ad: "Ders arıyorum", akis: "ders" }, { ad: "Stüdyom var", akis: "studyo" }, { ad: "Canlı temsilci", canli: true }];
const ILK: Durum = { mesaj: [{ m: "Merhaba, PilatesTopu ekibinden yazıyorum. Top seçimi, alet alım satımı, ders ve stüdyo kaydında yardımcı oluruz. Ne yapmak istersin?", cip: BAS }], akis: null, adim: 0, c: {}, bilgi: {} };
const metin = (a: Adim, c: Record<string, string>) => (typeof a.soru === "function" ? a.soru(c) : a.soru);

function canliAc(): Promise<void> {
  type W = Window & { MoniChat?: { open: () => void } };
  const w = window as W;
  if (w.MoniChat) { w.MoniChat.open(); return Promise.resolve(); }
  return new Promise((tamam, hata) => {
    const t = setTimeout(() => hata(new Error("zaman")), 9000);
    const bitti = () => { if (!w.MoniChat) return; clearTimeout(t); w.MoniChat.open(); tamam(); };
    window.addEventListener("monichat:ready", bitti, { once: true });
    const s = document.createElement("script");
    s.src = "https://monetionpro.com/w/v1/monichat.js"; s.async = true;
    s.dataset.key = "pk_pilatestopu_web"; s.dataset.launcher = "0"; s.dataset.lang = "tr";
    s.onerror = () => { clearTimeout(t); s.remove(); hata(new Error("yukleme")); };
    s.onload = () => { const i = setInterval(() => { if (w.MoniChat) { clearInterval(i); bitti(); } }, 150); setTimeout(() => clearInterval(i), 8000); };
    document.body.append(s);
  });
}

export default function Pencere({ acik, istek, kapat, sayfa }: { acik: boolean; istek: Istek; kapat: () => void; sayfa: string }) {
  const [d, setD] = useState<Durum>(() => { try { const x = JSON.parse(sessionStorage.getItem(ANAHTAR) || ""); if (x?.mesaj?.length) return x; } catch {} return ILK; });
  const [yaz, setYaz] = useState("");
  const [bekle, setBekle] = useState(false);
  const [uyari, setUyari] = useState("");
  const son = useRef<HTMLDivElement>(null), giris = useRef<HTMLInputElement>(null), islenen = useRef(0), dr = useRef(d);
  dr.current = d;
  const mobil = () => window.matchMedia("(max-width: 639px)").matches;

  useEffect(() => { try { sessionStorage.setItem(ANAHTAR, JSON.stringify({ ...d, mesaj: d.mesaj.slice(-40), c: { ...d.c, Telefon: "" } })); } catch {} }, [d]);
  useEffect(() => { if (acik) son.current?.scrollIntoView({ block: "end" }); }, [d.mesaj.length, bekle, acik]);
  useEffect(() => {
    if (!acik) return;
    if (!mobil()) giris.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && kapat();
    window.addEventListener("keydown", k);
    const onceki = document.body.style.overflow; if (mobil()) document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = onceki; };
  }, [acik, kapat]);

  const sonraki = (a: AkisAdi, i: number, c: Record<string, string>) => { const l = AKIS[a].adimlar; while (i < l.length && (c[l[i].id] || (l[i].eger && !l[i].eger!(c)))) i++; return i; };

  const baslat = useCallback((akis: AkisAdi, ek: Record<string, string> = {}, ben?: string) => {
    setUyari("");
    setD((x) => {
      const c: Record<string, string> = { ...(x.bilgi.sehir ? { sehir: x.bilgi.sehir } : {}), ...(x.bilgi.urun && akis !== "studyo" && akis !== "ders" && akis !== "ara" ? { urun: x.bilgi.urun } : {}), ...(x.bilgi.Boy && akis === "al" ? { Boy: x.bilgi.Boy } : {}), ...ek };
      if (x.c.Ad) c.Ad = x.c.Ad;
      const i = sonraki(akis, 0, c), a = AKIS[akis].adimlar[i];
      return { ...x, akis, adim: i, c, mesaj: [...x.mesaj, ...(ben ? [{ ben: true, m: ben }] : []), { m: `${AKIS[akis].giris}${c.urun && akis !== "studyo" ? ` Ürün: ${c.urun}.` : ""}` }, { m: metin(a, c) }] };
    });
  }, []);

  useEffect(() => { if (istek.no && istek.no !== islenen.current) { islenen.current = istek.no; if (istek.akis) baslat(istek.akis, istek.bilgi); else if (istek.bilgi && Object.keys(istek.bilgi).length) setD((x) => ({ ...x, bilgi: { ...x.bilgi, ...istek.bilgi } })); } }, [istek, baslat]);

  async function gonder(akis: AkisAdi, c: Record<string, string>) {
    setBekle(true);
    const { Ad, Telefon, sehir, urun, ...kalan } = c;
    const sorular = dr.current.mesaj.filter((m) => m.ben).map((m) => m.m).filter((m) => !/\d{7,}/.test(m.replace(/\D/g, ""))).slice(0, 12).join(" / ");
    try {
      const r = await fetch("/api/talep", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tur: AKIS[akis].tur, ad: Ad, telefon: Telefon, sehir, urun, sayfa, detay: [...Object.entries(kalan).filter(([, v]) => v && v !== "-"), ["Sohbette yazdıkları", sorular]] }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Talep kaydedilemedi.");
      setD((x) => ({ ...x, akis: null, bilgi: {}, c: { Ad }, mesaj: [...x.mesaj, { m: AKIS[akis].bitis, cip: [{ ad: "Başka bir şey soracağım", soru: "Merhaba" }, ...(akis === "studyo" ? [{ ad: "Profili ayrıntılı doldur", href: "/studyonu-ekle" }] : [])] }] }));
    } catch (e) {
      const i = AKIS[akis].adimlar.length - 1;
      setD((x) => ({ ...x, akis, adim: i, c: { ...x.c, Telefon: "" }, mesaj: [...x.mesaj, { m: `${e instanceof Error ? e.message : "Bağlantı kurulamadı."} Numaranı tekrar yazarsan yeniden denerim.` }] }));
    } finally { setBekle(false); }
  }

  function cevapVer(v: string) {
    const x = dr.current, akis = x.akis!, l = AKIS[akis].adimlar, a = l[x.adim];
    let deger = v.trim();
    if (a.tip === "ad" && (deger.length < 2 || /\d/.test(deger))) return setUyari("Adını harflerle yazar mısın?");
    if (a.tip === "telefon" && !/^(\+?\d{1,3})?0?[2-5]\d{9}$/.test(deger.replace(/[\s().-]/g, ""))) return setUyari("Numarayı 05xx xxx xx xx şeklinde yazar mısın?");
    if (a.tip === "il") { const il = ILLER.find((i) => sadelestir(i) === sadelestir(deger)) || ILLER.find((i) => sadelestir(deger).length > 2 && sadelestir(i).startsWith(sadelestir(deger))); if (!il) return setUyari("Listeden bir il seçer misin?"); deger = il; }
    if (a.id === "Boy" && deger !== "-") { const n = Number(deger.replace(/[^\d]/g, "")); if (n < 120 || n > 220) return setUyari("Boyunu cm olarak yazar mısın? Örneğin 168"); deger = `${n} cm`; }
    setUyari(""); setYaz("");
    const c = { ...x.c, [a.id]: deger }, i = sonraki(akis, x.adim + 1, c), bitti = i >= l.length;
    setD({ ...x, c, adim: i, mesaj: [...x.mesaj, { ben: true, m: deger === "-" ? "Atla" : deger }, ...(bitti ? [] : [{ m: metin(l[i], c) }])] });
    if (bitti) gonder(akis, c);
  }

  async function sor(m: string) {
    setYaz(""); setUyari("");
    setD((x) => ({ ...x, akis: null, mesaj: [...x.mesaj, { ben: true, m }] })); setBekle(true);
    try {
      const r = await fetch("/api/sohbet", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mesaj: m, sayfa }) });
      const j: Cevap = await r.json(); if (!r.ok) throw new Error();
      setD((x) => ({ ...x, bilgi: { ...x.bilgi, ...j.bilgi }, mesaj: [...x.mesaj, { m: j.metin, kart: j.kartlar, cip: j.cip }] }));
    } catch { setD((x) => ({ ...x, mesaj: [...x.mesaj, { m: "Bağlantı kurulamadı. İnternetini kontrol edip tekrar dener misin?" }] })); }
    finally { setBekle(false); }
  }

  async function canli() {
    setD((x) => ({ ...x, akis: null, mesaj: [...x.mesaj, { ben: true, m: "Canlı temsilci" }, { m: "Seni ekibimize bağlıyorum." }] })); setBekle(true);
    try { await canliAc(); kapat(); }
    catch { setD((x) => ({ ...x, mesaj: [...x.mesaj, { m: "Canlı görüşme şu an açılamadı. Numaranı bırakırsan seni arayalım.", cip: [{ ad: "Numaramı bırakayım", akis: "ara" }] }] })); }
    finally { setBekle(false); }
  }
  const cipBas = (c: Cip) => (c.canli ? canli() : c.akis ? baslat(c.akis, {}, c.ad) : c.soru ? sor(c.soru) : undefined);

  const akis = d.akis ? AKIS[d.akis] : null, adim = akis?.adimlar[d.adim] || null;
  const iller = adim?.tip === "il" && yaz.length > 0 ? ILLER.filter((i) => sadelestir(i).startsWith(sadelestir(yaz))).slice(0, 6) : adim?.tip === "il" ? ["İstanbul", "Ankara", "İzmir", "Antalya", "Bursa"] : [];
  const oran = akis ? Math.round((d.adim / akis.adimlar.length) * 100) : 0;
  const cipSinif = "rounded-full border border-cizgi bg-white px-4 py-2.5 text-sm font-semibold hover:border-vurgu hover:text-vurgu";

  return (
    <div role="dialog" aria-label="Canlı destek" hidden={!acik}
      className={`${acik ? "flex" : "hidden"} fixed inset-0 z-[60] h-[100dvh] flex-col bg-zemin sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(640px,calc(100dvh-8rem))] sm:w-[400px] sm:overflow-hidden sm:rounded-2xl sm:border sm:border-cizgi sm:shadow-2xl`}>
      <div className="flex items-center gap-3 border-b border-cizgi bg-white px-4 py-3">
        <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#D6246E" /><circle cx="32" cy="32" r="18.5" fill="none" stroke="#fff" strokeWidth="5" /><circle cx="24.5" cy="25.5" r="7" fill="#fff" /></svg>
        <div className="min-w-0 flex-1"><p className="font-bold leading-tight">PilatesTopu · Canlı destek</p><p className="text-sm text-gri">7/24 çevrimiçi · ekibimiz kısa sürede döner</p></div>
        <button onClick={() => { setD(ILK); setUyari(""); }} className="rounded-lg px-2 py-2 text-sm font-semibold text-gri hover:text-murekkep">Baştan</button>
        <button onClick={kapat} aria-label="Sohbeti kapat" className="grid h-10 w-10 place-items-center rounded-full text-2xl leading-none hover:bg-zemin">×</button>
      </div>
      {akis && <div className="h-1 bg-cizgi" role="progressbar" aria-valuenow={oran} aria-valuemin={0} aria-valuemax={100} aria-label="Talep ilerlemesi"><div className="h-full bg-vurgu transition-all" style={{ width: `${Math.max(6, oran)}%` }} /></div>}

      <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" role="log" aria-live="polite">
        {d.mesaj.map((m, i) => (
          <div key={i} className={m.ben ? "flex justify-end" : ""}>
            <div className={m.ben ? "max-w-[82%] rounded-2xl rounded-br-md bg-murekkep px-4 py-2.5 text-white" : "max-w-[92%]"}>
              {m.ben ? m.m : <p className="inline-block whitespace-pre-line rounded-2xl rounded-bl-md border border-cizgi bg-white px-4 py-2.5 leading-relaxed">{m.m}</p>}
              {m.kart && <div className="mt-2 space-y-2">{m.kart.map((k) => (
                <Link key={k.href} href={k.href} onClick={() => mobil() && kapat()} className="flex items-center gap-3 rounded-2xl border border-cizgi bg-white p-3 hover:border-murekkep">
                  <Art tur={k.art as ArtTur} cap={k.cap} className="h-12 w-14 flex-shrink-0" /><span><strong className="block leading-tight">{k.ad}</strong><span className="text-sm text-gri">{k.alt}</span></span>
                </Link>))}</div>}
              {m.cip && i === d.mesaj.length - 1 && !bekle && <div className="mt-2.5 flex flex-wrap gap-2">{m.cip.map((c) => c.href ? <Link key={c.ad} href={c.href} onClick={() => mobil() && kapat()} className={cipSinif}>{c.ad}</Link> : <button key={c.ad} onClick={() => cipBas(c)} className={cipSinif}>{c.ad}</button>)}</div>}
            </div>
          </div>
        ))}
        {bekle && <p className="inline-flex gap-1 rounded-2xl border border-cizgi bg-white px-4 py-4" aria-label="Yazıyor">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-pulse rounded-full bg-gri" style={{ animationDelay: `${i * 160}ms` }} />)}</p>}
        {adim && !bekle && (adim.secenek || iller.length > 0 || adim.atla) && (
          <div className="flex flex-wrap gap-2">
            {(adim.secenek || iller).map((s) => <button key={s} onClick={() => cevapVer(s)} className={cipSinif}>{s}</button>)}
            {adim.atla && <button onClick={() => cevapVer("-")} className="px-3 py-2.5 text-sm font-semibold text-gri underline">Atla</button>}
          </div>
        )}
        <div ref={son} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); const v = yaz.trim(); if (!v || bekle) return; if (adim && !(adim.secenek && !adim.tip && !adim.secenek.some((s) => sadelestir(s) === sadelestir(v)) && /\?|nedir|ne kadar/.test(v))) cevapVer(v); else sor(v); }}
        className="border-t border-cizgi bg-white px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3">
        {uyari && <p role="alert" className="mb-2 px-1 text-sm font-semibold text-red-700">{uyari}</p>}
        <div className="flex gap-2">
          <input ref={giris} value={yaz} onChange={(e) => setYaz(e.target.value)} maxLength={300} aria-label="Mesajın" placeholder={adim?.ipucu || "Sorunu yaz"} type={adim?.tip === "telefon" ? "tel" : "text"} autoComplete={adim?.tip === "telefon" ? "tel" : adim?.tip === "ad" ? "name" : "off"}
            className="h-12 min-w-0 flex-1 rounded-xl border border-cizgi bg-zemin px-4 text-base focus:border-murekkep focus:outline-none" />
          <button className="h-12 rounded-xl bg-vurgu px-5 font-semibold text-white hover:bg-vurgu-koyu disabled:opacity-50" disabled={!yaz.trim() || bekle}>Gönder</button>
        </div>
        {akis && <button type="button" onClick={() => { setUyari(""); setYaz(""); setD((x) => ({ ...x, akis: null, mesaj: [...x.mesaj, { m: "Tamam, bıraktım. Başka nasıl yardımcı olayım?", cip: BAS }] })); }} className="mt-2 px-1 text-sm text-gri underline">Vazgeç, soru soracağım</button>}
        {!akis && <p className="mt-2 px-1 text-xs text-gri">Sağlık tavsiyesi vermez. <Link href="/gizlilik-politikasi" className="underline">Gizlilik</Link></p>}
      </form>
    </div>
  );
}
