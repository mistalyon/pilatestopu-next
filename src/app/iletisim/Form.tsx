"use client";
import { useState } from "react";

export default function Form() {
  const [d, setD] = useState<"" | "gidiyor" | "tamam">(""), [h, setH] = useState("");
  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setD("gidiyor"); setH("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/talep", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, tur: "İletişim mesajı", urun: f.konu, sayfa: "/iletisim" }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Mesaj gönderilemedi.");
      setD("tamam");
    } catch (x) { setD(""); setH(x instanceof TypeError ? "Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene." : (x as Error).message); }
  }
  if (d === "tamam") return <div className="kart p-8" role="status"><h2 className="baslik text-2xl">Mesajın bize ulaştı</h2><p className="mt-2 text-gri">Bıraktığın telefondan sana dönüş yapacağız.</p></div>;
  return (
    <form onSubmit={gonder} className="kart space-y-5 p-6 sm:p-8">
      <h2 className="baslik text-2xl">Mesaj gönder</h2>
      <div className="grid gap-5 sm:grid-cols-2"><label className="alan">Adın<input name="ad" required minLength={2} autoComplete="name" /></label><label className="alan">Telefonun<input name="telefon" type="tel" required autoComplete="tel" placeholder="05xx xxx xx xx" /></label></div>
      <label className="alan">E-posta (isteğe bağlı)<input name="eposta" type="email" autoComplete="email" /></label>
      <label className="alan">Konu<select name="konu" className="mt-1.5 h-12 w-full rounded-xl border border-cizgi bg-white px-3 text-base font-normal"><option>Ders arıyorum</option><option>Ürün almak istiyorum</option><option>Ekipman satmak istiyorum</option><option>Stüdyom hakkında</option><option>Bilgi düzeltme</option><option>Diğer</option></select></label>
      <label className="alan">Mesajın<textarea name="not" required rows={5} maxLength={700} className="mt-1.5 w-full rounded-xl border border-cizgi bg-white p-4 text-base font-normal focus:border-murekkep focus:outline-none" /></label>
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {h && <p role="alert" className="font-semibold text-red-700">{h}</p>}
      <button className="btn w-full" disabled={d === "gidiyor"}>{d === "gidiyor" ? "Gönderiliyor" : "Mesajı gönder"}</button>
    </form>
  );
}
