"use client";
import { useState } from "react";
import Link from "next/link";

const TURLER = ["Almak istiyorum", "Satmak istiyorum", "Stüdyom için toptan"] as const;
const KAYIT = ["Almak istiyor", "Satmak istiyor", "Toptan almak istiyor"];

export default function TalepFormu({ urun, ilk = 0 }: { urun: string; ilk?: 0 | 1 | 2 }) {
  const [tur, setTur] = useState<number>(ilk);
  const [durum, setDurum] = useState<"" | "gidiyor" | "tamam" | string>("");

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setDurum("gidiyor");
    try {
      const r = await fetch("/api/talep", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, tur: KAYIT[tur], urun, sayfa: location.pathname }) });
      const j = await r.json().catch(() => ({}));
      setDurum(r.ok ? "tamam" : j.error || "Talep gönderilemedi. Biraz sonra tekrar dene.");
    } catch { setDurum("Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene."); }
  }

  if (durum === "tamam") return (
    <div className="kart p-6 sm:p-8" id="talep" role="status">
      <h2 className="baslik text-2xl">Talebin ulaştı</h2>
      <p className="mt-2 text-gri">{urun} için bıraktığın bilgilere bakıp seni telefonla arayacağız.</p>
    </div>
  );
  return (
    <form onSubmit={gonder} className="kart p-6 sm:p-8" id="talep">
      <h2 className="baslik text-2xl">Talep bırak, ücretsiz</h2>
      <p className="mt-1 text-gri">{urun}</p>
      <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Talep türü">
        {TURLER.map((t, i) => (
          <button key={t} type="button" role="radio" aria-checked={i === tur} onClick={() => setTur(i)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${i === tur ? "border-vurgu bg-vurgu text-white" : "border-cizgi bg-white hover:border-murekkep"}`}>{t}</button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <label className="alan">Adın<input name="ad" required maxLength={80} autoComplete="name" /></label>
        <label className="alan">Telefonun<input name="telefon" required type="tel" inputMode="tel" maxLength={20} autoComplete="tel" placeholder="05xx xxx xx xx" /></label>
        <label className="alan">Şehir<input name="sehir" required maxLength={40} autoComplete="address-level1" /></label>
        <label className="alan">Not<input name="not" maxLength={500} placeholder={tur === 1 ? "Model, yaş, istediğin fiyat" : tur === 2 ? "Adet ve teslim yeri" : "Ölçü ve bütçe"} /></label>
      </div>
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <button className="btn mt-5 w-full sm:w-auto" disabled={durum === "gidiyor"}>{durum === "gidiyor" ? "Gönderiliyor" : "Talebi gönder"}</button>
      {durum && durum !== "gidiyor" && <p className="mt-3 text-sm font-semibold text-red-700" role="alert">{durum}</p>}
      <p className="mt-3 text-sm text-gri">Bilgilerini yalnız bu talep için kullanırız. <Link href="/gizlilik-politikasi" className="underline">Gizlilik politikası</Link></p>
    </form>
  );
}
