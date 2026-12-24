"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";

const MENU = [
  { ad: "Pilates topu", href: "/pilates-topu" },
  { ad: "Ürünler", href: "/urunler" },
  { ad: "Reformer", href: "/urunler/reformer-pilates-aleti" },
  { ad: "İkinci el", href: "/urunler/ikinci-el-reformer" },
  { ad: "Stüdyolar", href: "/p-c" },
  { ad: "Rehber", href: "/blog" },
];

export function Ara({ className = "" }: { className?: string }) {
  return (
    <form action="/ara" role="search" className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gri" aria-hidden="true" />
      <input name="q" type="search" required aria-label="Ürün, şehir veya konu ara" placeholder="Ürün, şehir veya konu ara" className="h-11 w-full rounded-full border border-cizgi bg-white pl-11 pr-4 focus:border-murekkep focus:outline-none" />
    </form>
  );
}

export default function Header() {
  const [acik, setAcik] = useState(false);
  const p = usePathname();
  // En uzun eşleşme seçilir: /urunler/reformer... iken yalnız "Reformer" vurgulanır.
  const secili = MENU.filter((m) => p === m.href || p.startsWith(m.href + "/")).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return (
    <header className="sticky top-0 z-50 border-b border-cizgi bg-zemin/95 backdrop-blur">
      <div className="kap flex h-16 items-center gap-5">
        <Link href="/" onClick={() => setAcik(false)} className="flex-shrink-0"><img src="/images/logo.svg" alt="PilatesTopu ana sayfa" width={128} height={35} /></Link>
        <Ara className="hidden max-w-md flex-1 md:block" />
        <Link href="/studyonu-ekle" className="ml-auto hidden h-11 items-center rounded-full bg-murekkep px-5 text-sm font-semibold text-white hover:bg-black md:inline-flex">Stüdyonu ekle</Link>
        <button className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-cizgi bg-white md:hidden" onClick={() => setAcik(!acik)} aria-expanded={acik} aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}>
          {acik ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <nav aria-label="Ana menü" className={`${acik ? "block" : "hidden"} border-t border-cizgi md:block md:border-0`}>
        <div className="kap flex flex-col pb-4 pt-3 md:flex-row md:gap-7 md:pb-0 md:pt-0">
          <Ara className="mb-2 md:hidden" />
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} onClick={() => setAcik(false)} aria-current={secili === m.href ? "page" : undefined}
              className={`py-3 font-semibold md:border-b-2 md:pb-2.5 md:pt-1 md:text-[15px] ${secili === m.href ? "border-vurgu text-vurgu" : "border-transparent hover:text-vurgu"}`}>{m.ad}</Link>
          ))}
          <Link href="/studyonu-ekle" onClick={() => setAcik(false)} className="py-3 font-semibold md:hidden">Stüdyonu ekle</Link>
        </div>
      </nav>
    </header>
  );
}
