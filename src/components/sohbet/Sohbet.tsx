"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { AkisAdi } from "@/lib/sohbet-ac";

const Pencere = dynamic(() => import("./Pencere"), { ssr: false });
export type Istek = { no: number; akis?: AkisAdi; bilgi?: Record<string, string> };

/** Düğme her sayfada; pencere kodu yalnız ilk açılışta iner. */
export default function Sohbet() {
  const [acik, setAcik] = useState(false);
  const [yuklu, setYuklu] = useState(false);
  const [istek, setIstek] = useState<Istek>({ no: 0 });
  const [davet, setDavet] = useState("");
  const dugme = useRef<HTMLButtonElement>(null);
  const yol = usePathname();
  const ac = useCallback((akis?: AkisAdi, bilgi?: Record<string, string>) => { setDavet(""); setYuklu(true); setAcik(true); setIstek((i) => ({ no: i.no + 1, akis, bilgi })); }, []);
  const kapat = useCallback(() => { setAcik(false); dugme.current?.focus(); }, []);

  useEffect(() => {
    const d = (e: Event) => { const x = (e as CustomEvent).detail || {}; ac(x.akis, x.bilgi); };
    window.addEventListener("sohbet:ac", d);
    return () => window.removeEventListener("sohbet:ac", d);
  }, [ac]);

  // Davet balonu: oturumda bir kez, yalnız ilgili sayfalarda ve kişi okumaya başladıktan sonra.
  useEffect(() => {
    if (acik || yol === "/studyonu-ekle") { setDavet(""); return; }
    let ok = true; try { ok = !sessionStorage.getItem("sohbet-davet"); } catch {}
    if (!ok) return;
    const m = yol.startsWith("/pilates-topu") ? "Boyunu yaz, sana uygun topu söyleyeyim." : yol.includes("ikinci-el") ? "Reformer mı alıyorsun, satıyor musun?" : yol.startsWith("/urunler") ? "Hangisini almalısın, birlikte bakalım mı?" : yol.startsWith("/p-c") || yol.startsWith("/salon") ? "Sana uygun dersi bulalım mı?" : "";
    if (!m) return;
    const t = setTimeout(() => { setDavet(m); try { sessionStorage.setItem("sohbet-davet", "1"); } catch {} }, 20000);
    return () => clearTimeout(t);
  }, [yol, acik]);

  return (
    <>
      {davet && !acik && (
        <div className="fixed bottom-24 right-4 z-40 max-w-[260px] rounded-2xl border border-cizgi bg-white p-4 pr-9 shadow-lg sm:right-6">
          <button className="text-left font-semibold" onClick={() => ac()}>{davet}</button>
          <button aria-label="Mesajı kapat" className="absolute right-1 top-1 grid h-8 w-8 place-items-center text-gri" onClick={() => setDavet("")}>×</button>
        </div>
      )}
      <button ref={dugme} type="button" onClick={() => (acik ? kapat() : ac())} aria-expanded={acik} aria-haspopup="dialog"
        className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 h-14 items-center gap-2.5 rounded-full bg-murekkep pl-4 pr-5 font-semibold text-white shadow-lg hover:bg-black sm:right-6 ${acik ? "hidden sm:inline-flex" : "inline-flex"}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 1-4.3 16.9L3.5 21l1.1-4.2A9 9 0 0 1 12 3z" fill="#D6246E" /><circle cx="8.3" cy="12" r="1.2" fill="#fff" /><circle cx="12" cy="12" r="1.2" fill="#fff" /><circle cx="15.7" cy="12" r="1.2" fill="#fff" /></svg>
        {acik ? "Kapat" : "Canlı destek"}
      </button>
      {yuklu && <Pencere acik={acik} istek={istek} kapat={kapat} sayfa={yol} />}
    </>
  );
}
