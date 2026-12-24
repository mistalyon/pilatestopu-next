import Link from "next/link";
import { Suspense } from "react";
import { Ara } from "@/components/layout/Header";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
export default function NotFound() {
  return (
    <div className="kap max-w-3xl py-16 sm:py-24">
      <h1 className="baslik text-4xl sm:text-6xl">Bu sayfa artık burada değil</h1>
      <p className="mt-4 text-lg text-gri">Taşınmış veya kaldırılmış olabilir. Aradığını yaz ya da aşağıdan devam et.</p>
      <Suspense><Ara className="mt-7" /></Suspense>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="/pilates-topu" className="btn-acik">Pilates topu</Link><Link href="/urunler" className="btn-acik">Ürünler</Link><Link href="/p-c" className="btn-acik">Stüdyolar</Link><Link href="/blog" className="btn-acik">Rehber</Link><SohbetDugmesi>Asistana sor</SohbetDugmesi></div>
    </div>
  );
}
