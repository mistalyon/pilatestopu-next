"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ILLER, ilSlug } from "@/lib/iller";

type V = { ad: string; tur: string; il: string; ilce: string; adres: string; dersler: string[]; bicim: string[]; kime: string; deneme: string; ucret: string; egitmen: string; reformer: string; gunler: string[]; saat: string; olanak: string[]; tanitim: string; web: string; instagram: string; ihtiyac: string[]; yetkili: string; rol: string; telefon: string; eposta: string; onay: boolean };
const BOS: V = { ad: "", tur: "", il: "", ilce: "", adres: "", dersler: [], bicim: [], kime: "", deneme: "", ucret: "", egitmen: "", reformer: "", gunler: [], saat: "", olanak: [], tanitim: "", web: "", instagram: "", ihtiyac: [], yetkili: "", rol: "", telefon: "", eposta: "", onay: false };
const ADIM = ["Stüdyon", "Konum", "Dersler", "Olanaklar", "Tanıtım", "İletişim"];
const ANAHTAR = "studyo-kayit-v1";
const tel = (t: string) => /^(\+?90|0)?[2-5]\d{9}$/.test(t.replace(/[\s().-]/g, ""));

/** Adım geçerli mi? Dönen metin ekranda gösterilir. */
function hata(a: number, v: V): Partial<Record<keyof V, string>> {
  const h: Partial<Record<keyof V, string>> = {};
  if (a === 0) { if (v.ad.trim().length < 2) h.ad = "Stüdyonun adını yaz."; if (!v.tur) h.tur = "Birini seç."; }
  if (a === 1) { if (!v.il) h.il = "İl seç."; if (v.ilce.trim().length < 2) h.ilce = "İlçeyi yaz."; }
  if (a === 2 && !v.dersler.length) h.dersler = "En az bir ders türü seç.";
  if (a === 5) {
    if (v.yetkili.trim().length < 2) h.yetkili = "Adını yaz.";
    if (!tel(v.telefon)) h.telefon = "Telefonu 05xx xxx xx xx şeklinde yaz.";
    if (v.eposta && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.eposta)) h.eposta = "E-posta adresini kontrol et.";
    if (!v.onay) h.onay = "Devam etmek için onay ver.";
  }
  return h;
}
const taslak = (v: V) => `${v.ad || "Stüdyomuz"}, ${[v.ilce, v.il].filter(Boolean).join(", ") || "şehrinde"} konumunda ${v.dersler.length ? v.dersler.join(", ").toLocaleLowerCase("tr") : "pilates"} dersleri veren ${v.tur ? v.tur.toLocaleLowerCase("tr") : "bir stüdyo"}. ${v.bicim.length ? `Dersler ${v.bicim.join(", ").toLocaleLowerCase("tr")} olarak yapılıyor. ` : ""}${v.egitmen ? `Ekipte ${v.egitmen} eğitmen var. ` : ""}${v.deneme === "Ücretsiz" ? "İlk deneme dersi ücretsiz. " : v.deneme === "Ücretli" ? "Deneme dersi alabilirsin. " : ""}${v.olanak.length ? `Stüdyoda ${v.olanak.join(", ").toLocaleLowerCase("tr")} bulunuyor.` : ""}`.trim();

export default function Kayit() {
  const [v, setV] = useState<V>(BOS);
  const [a, setA] = useState(0);
  const [h, setH] = useState<Partial<Record<keyof V, string>>>({});
  const [durum, setDurum] = useState<"" | "gidiyor" | "tamam">("");
  const [genel, setGenel] = useState("");
  const [surdu, setSurdu] = useState(false);
  const bas = useRef<HTMLHeadingElement>(null), ilk = useRef(true);

  useEffect(() => { try { const x = JSON.parse(localStorage.getItem(ANAHTAR) || ""); if (x?.v?.ad) { setV({ ...BOS, ...x.v, onay: false }); setA(Math.min(5, x.a || 0)); setSurdu(true); } } catch {} }, []);
  useEffect(() => { if (durum === "tamam" || v === BOS) return; const t = setTimeout(() => { try { localStorage.setItem(ANAHTAR, JSON.stringify({ v, a })); } catch {} }, 400); return () => clearTimeout(t); }, [v, a, durum]);
  useEffect(() => { if (ilk.current) { ilk.current = false; return; } bas.current?.focus(); bas.current?.scrollIntoView({ block: "center" }); }, [a, durum]);

  const yaz = <K extends keyof V>(k: K, x: V[K]) => { setV((o) => ({ ...o, [k]: x })); setH((o) => ({ ...o, [k]: undefined })); };
  const doluluk = useMemo(() => { const k: (keyof V)[] = ["ad", "tur", "il", "ilce", "adres", "dersler", "bicim", "deneme", "egitmen", "gunler", "saat", "olanak", "tanitim", "instagram", "yetkili", "telefon"]; return Math.round((k.filter((x) => (Array.isArray(v[x]) ? (v[x] as string[]).length : v[x])).length / k.length) * 100); }, [v]);

  async function ileri(e: React.FormEvent) {
    e.preventDefault(); setGenel("");
    const x = hata(a, v); setH(x);
    if (Object.keys(x).length) { setTimeout(() => document.querySelector<HTMLElement>("[data-hata=true]")?.focus(), 0); return; }
    if (a < 5) return setA(a + 1);
    setDurum("gidiyor");
    const liste: [string, string][] = [["Tür", v.tur], ["İlçe", v.ilce], ["Adres", v.adres], ["Dersler", v.dersler.join(", ")], ["Ders biçimi", v.bicim.join(", ")], ["Kime", v.kime], ["Deneme dersi", v.deneme], ["Ücret bilgisi", v.ucret], ["Eğitmen sayısı", v.egitmen], ["Reformer sayısı", v.reformer], ["Açık günler", v.gunler.join(", ")], ["Saatler", v.saat], ["Olanaklar", v.olanak.join(", ")], ["Tanıtım", v.tanitim || taslak(v)], ["Web sitesi", v.web], ["Instagram", v.instagram], ["İhtiyacı", v.ihtiyac.join(", ")], ["Görevi", v.rol], ["Profil doluluğu", `%${doluluk}`]];
    try {
      const r = await fetch("/api/talep", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tur: "Stüdyo kaydı", urun: v.ad, ad: v.yetkili, telefon: v.telefon, eposta: v.eposta, sehir: v.il, sayfa: "/studyonu-ekle", detay: liste.filter(([, x]) => x) }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Başvuru gönderilemedi.");
      try { localStorage.removeItem(ANAHTAR); } catch {}
      setDurum("tamam");
    } catch (e) { setDurum(""); setGenel(e instanceof TypeError ? "Bağlantı kurulamadı. Bilgilerin bu cihazda kayıtlı, tekrar dene." : (e as Error).message); }
  }

  if (durum === "tamam") return (
    <div className="kart mx-auto max-w-2xl p-8 sm:p-12">
      <h2 ref={bas} tabIndex={-1} className="baslik text-3xl outline-none sm:text-4xl">{v.ad} başvurusu bize ulaştı</h2>
      <p className="mt-3 text-lg text-gri">Profilin yüzde {doluluk} dolu. Sayfan, bilgileri birlikte doğruladıktan sonra yayına girer.</p>
      <ol className="mt-8 space-y-5">{[["Seni arıyoruz", `${v.telefon} numarasından bilgileri teyit edeceğiz.`], ["Fotoğrafları alıyoruz", "Stüdyo, alet ve ekip fotoğraflarını hazırla. En az 5 kare yeterli."], ["Sayfan yayına giriyor", `${v.il} listesinde kendi sayfanla görünürsün.`]].map(([b, m], i) => <li key={b} className="flex gap-4"><span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-murekkep font-bold text-white" aria-hidden="true">{i + 1}</span><span><strong className="block text-lg">{b}</strong><span className="text-gri">{m}</span></span></li>)}</ol>
      <div className="mt-8 flex flex-wrap gap-3"><Link href={`/p-c/${ilSlug(v.il)}`} className="btn">{v.il} sayfasına bak</Link><Link href="/urunler" className="btn-acik">Stüdyo ekipmanları</Link></div>
    </div>
  );

  const Sec = ({ k, l, cok }: { k: keyof V; l: string[]; cok?: boolean }) => (
    <div className="mt-2 flex flex-wrap gap-2" role={cok ? "group" : "radiogroup"}>{l.map((x, i) => { const s = cok ? (v[k] as string[]).includes(x) : v[k] === x; return (
      <button key={x} type="button" role={cok ? "checkbox" : "radio"} aria-checked={s} data-hata={i === 0 && !!h[k]} onClick={() => yaz(k, (cok ? (s ? (v[k] as string[]).filter((y) => y !== x) : [...(v[k] as string[]), x]) : s ? "" : x) as never)}
        className={`min-h-[44px] rounded-full border px-4 py-2 font-semibold ${s ? "border-vurgu bg-vurgu text-white" : "border-cizgi bg-white hover:border-murekkep"}`}>{x}</button>); })}</div>
  );
  const Hata = ({ k }: { k: keyof V }) => (h[k] ? <p className="mt-1.5 text-sm font-semibold text-red-700" role="alert">{h[k]}</p> : null);
  const alan = (k: keyof V, etiket: string, o: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div><label className="alan">{etiket}<input value={v[k] as string} data-hata={!!h[k]} aria-invalid={!!h[k]} onChange={(e) => yaz(k, e.target.value as never)} maxLength={120} {...o} /></label><Hata k={k} /></div>
  );
  const Baslik = ({ b, a: alt }: { b: string; a?: string }) => <div><p className="font-semibold">{b}</p>{alt && <p className="text-sm text-gri">{alt}</p>}</div>;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
      <form onSubmit={ileri} noValidate className="kart p-5 sm:p-8">
        <ol className="flex gap-1.5" aria-label="Kayıt adımları">{ADIM.map((x, i) => (
          <li key={x} className="flex-1"><button type="button" disabled={i > a} onClick={() => setA(i)} aria-current={i === a ? "step" : undefined} className="w-full text-left disabled:cursor-default">
            <span className={`block h-1.5 rounded-full ${i <= a ? "bg-vurgu" : "bg-cizgi"}`} /><span className={`mt-2 hidden text-sm sm:block ${i === a ? "font-bold" : "text-gri"}`}>{x}</span></button></li>))}</ol>
        <p className="mt-3 text-sm text-gri sm:hidden">Adım {a + 1} / 6</p>
        {surdu && a > 0 && <p className="mt-4 rounded-xl bg-zemin px-4 py-3 text-sm">Kaldığın yerden devam ediyorsun. <button type="button" className="font-semibold underline" onClick={() => { setV(BOS); setA(0); setSurdu(false); try { localStorage.removeItem(ANAHTAR); } catch {} }}>Baştan başla</button></p>}
        <h2 ref={bas} tabIndex={-1} className="baslik mt-6 text-3xl outline-none">{["Stüdyonu tanıyalım", "Neredesin?", "Hangi dersleri veriyorsun?", "Stüdyonda neler var?", "Kendini anlat", "Sana nasıl ulaşalım?"][a]}</h2>
        <div className="mt-6 space-y-7">
          {a === 0 && <>
            {alan("ad", "Stüdyonun adı", { placeholder: "Tabelada yazan ad", autoComplete: "organization", autoFocus: false })}
            <div><Baslik b="Hangisi seni anlatıyor?" /><Sec k="tur" l={["Pilates stüdyosu", "Bağımsız eğitmen", "Fizyoterapi kliniği", "Spor salonu", "Online eğitmen"]} /><Hata k="tur" /></div>
            <div><Baslik b="PilatesTopu'ndan ne bekliyorsun?" a="Birden fazla seçebilirsin" /><Sec k="ihtiyac" cok l={["Yeni üye", "Ekipman almak", "Ekipman satmak", "Eğitmen bulmak"]} /></div>
          </>}
          {a === 1 && <>
            <div><label className="alan">İl<select value={v.il} data-hata={!!h.il} onChange={(e) => yaz("il", e.target.value)} className="mt-1.5 h-12 w-full rounded-xl border border-cizgi bg-white px-3 text-base font-normal"><option value="">Seç</option>{ILLER.map((x) => <option key={x}>{x}</option>)}</select></label><Hata k="il" /></div>
            {alan("ilce", "İlçe", { placeholder: "Örneğin Kadıköy" })}
            {alan("adres", "Açık adres (isteğe bağlı)", { placeholder: "Mahalle, sokak, no", autoComplete: "street-address" })}
          </>}
          {a === 2 && <>
            <div><Baslik b="Ders türleri" a="Birden fazla seçebilirsin" /><Sec k="dersler" cok l={["Reformer", "Mat", "Klinik pilates", "Cadillac / tower", "Hamile pilatesi", "Doğum sonrası", "Çocuk", "Online"]} /><Hata k="dersler" /></div>
            <div><Baslik b="Ders biçimi" /><Sec k="bicim" cok l={["Birebir", "İki kişilik", "Küçük grup", "Grup"]} /></div>
            <div><Baslik b="Kimler katılabilir?" /><Sec k="kime" l={["Herkes", "Yalnız kadınlar", "Kadın ve erkek ayrı saat"]} /></div>
            <div><Baslik b="Deneme dersi" a="Deneme dersi, yeni üyenin ilk sorduğu şeydir." /><Sec k="deneme" l={["Ücretsiz", "Ücretli", "Yok"]} /></div>
            {alan("ucret", "Ders ücretin (isteğe bağlı)", { placeholder: "Örneğin: 8 grup dersi aylık tutar" })}
          </>}
          {a === 3 && <>
            <div className="grid gap-5 sm:grid-cols-2">{alan("egitmen", "Eğitmen sayısı", { inputMode: "numeric", maxLength: 3 })}{alan("reformer", "Reformer sayısı", { inputMode: "numeric", maxLength: 3 })}</div>
            <div><Baslik b="Açık olduğun günler" /><Sec k="gunler" cok l={["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]} /></div>
            {alan("saat", "Çalışma saatlerin", { placeholder: "Örneğin 08.00 - 21.00" })}
            <div><Baslik b="Olanaklar" /><Sec k="olanak" cok l={["Duş", "Soyunma odası", "Otopark", "Toplu taşımaya yakın", "Asansör", "Engelli erişimi", "Çocuk alanı", "Klima"]} /></div>
          </>}
          {a === 4 && <>
            <div><label className="alan">Kısa tanıtım<textarea value={v.tanitim} onChange={(e) => yaz("tanitim", e.target.value)} rows={6} maxLength={600} placeholder="Dersine ilk kez gelecek birine stüdyonu anlat" className="mt-1.5 w-full rounded-xl border border-cizgi bg-white p-4 text-base font-normal focus:border-murekkep focus:outline-none" /></label>
              <div className="mt-2 flex items-center justify-between"><button type="button" className="font-semibold text-vurgu underline underline-offset-4" onClick={() => yaz("tanitim", taslak(v))}>Cevaplarımdan taslak yaz</button><span className="text-sm text-gri">{v.tanitim.length} / 600</span></div></div>
            {alan("instagram", "Instagram (isteğe bağlı)", { placeholder: "@studyoadi" })}
            {alan("web", "Web sitesi (isteğe bağlı)", { placeholder: "ornek.com", inputMode: "url" })}
          </>}
          {a === 5 && <>
            <div className="grid gap-5 sm:grid-cols-2">{alan("yetkili", "Adın soyadın", { autoComplete: "name" })}{alan("telefon", "Telefonun", { type: "tel", autoComplete: "tel", placeholder: "05xx xxx xx xx" })}</div>
            {alan("eposta", "E-posta (isteğe bağlı)", { type: "email", autoComplete: "email" })}
            <div><Baslik b="Stüdyodaki görevin" /><Sec k="rol" l={["Sahibi", "Yönetici", "Eğitmen"]} /></div>
            <div><label className="flex gap-3"><input type="checkbox" checked={v.onay} data-hata={!!h.onay} onChange={(e) => yaz("onay", e.target.checked)} className="mt-1 h-5 w-5 accent-vurgu" /><span className="text-gri">Bu bilgileri paylaşmaya yetkiliyim, stüdyo sayfasında yayınlanmasını ve aranmayı kabul ediyorum. <Link href="/gizlilik-politikasi" className="underline">Gizlilik politikası</Link></span></label><Hata k="onay" /></div>
          </>}
        </div>
        {genel && <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-700">{genel}</p>}
        <div className="mt-8 flex items-center justify-between gap-3">
          {a > 0 ? <button type="button" className="btn-acik" onClick={() => setA(a - 1)}>Geri</button> : <span />}
          <button className="btn min-w-[150px]" disabled={durum === "gidiyor"}>{durum === "gidiyor" ? "Gönderiliyor" : a === 5 ? "Başvuruyu gönder" : "Devam et"}</button>
        </div>
        <p className="mt-4 text-sm text-gri">Yazdıkların bu cihazda saklanır, yarım bırakırsan geri dönebilirsin.</p>
      </form>

      <aside className="lg:sticky lg:top-32" aria-label="Sayfanın önizlemesi">
        <div className="mb-3 flex items-baseline justify-between"><p className="font-bold">Sayfan böyle görünecek</p><p className="text-sm text-gri">%{doluluk} dolu</p></div>
        <div className="kart overflow-hidden">
          <div className="flex h-28 items-end bg-[#E6EAF1] p-4"><span className="rounded-full bg-white px-3 py-1 text-sm font-semibold">{v.tur || "Stüdyo türü"}</span></div>
          <div className="p-5">
            <p className="baslik break-words text-2xl">{v.ad || "Stüdyonun adı"}</p>
            <p className="mt-1 text-gri">{[v.ilce, v.il].filter(Boolean).join(", ") || "İlçe, il"}</p>
            {v.dersler.length > 0 && <p className="mt-3 flex flex-wrap gap-1.5">{v.dersler.map((x) => <span key={x} className="rounded-full border border-cizgi px-2.5 py-1 text-sm">{x}</span>)}</p>}
            <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-gri">{v.tanitim || (v.dersler.length ? taslak(v) : "Tanıtımın burada görünür.")}</p>
            {(v.gunler.length > 0 || v.saat) && <p className="mt-3 text-sm"><strong>Açık:</strong> {[v.gunler.join(", "), v.saat].filter(Boolean).join(" / ")}</p>}
            <span className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-vurgu font-semibold text-white">{v.deneme === "Ücretsiz" ? "Ücretsiz deneme dersi iste" : "Ders bilgisi iste"}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
