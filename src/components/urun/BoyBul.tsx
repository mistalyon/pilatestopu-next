"use client";
import { useState } from "react";
import Link from "next/link";
import { capBul } from "@/lib/boy";

/** Boya göre top: kaydırınca top gerçek oranında büyür. */
export default function BoyBul({ baslik = "Boyuna göre pilates topu" }: { baslik?: string }) {
  const [boy, setBoy] = useState(168);
  const cap = capBul(boy);
  const s = 200 / 210; // 210 cm = 200 px
  return (
    <div className="kart p-6 sm:p-8">
      <h2 className="baslik text-2xl">{baslik}</h2>
      <div className="mt-6 flex h-[212px] items-end justify-center gap-8 border-b border-cizgi" aria-hidden="true">
        <svg height={boy * s} viewBox="0 0 60 200" className="transition-all duration-200">
          <circle cx="30" cy="14" r="13" fill="#8B96AB" />
          <path d="M14 38a8 8 0 0 1 8-6h16a8 8 0 0 1 8 6l4 60h-9l-2 100H33l-3-84-3 84h-6l-2-100h-9z" fill="#C9D1DE" />
        </svg>
        <div className="rounded-full transition-all duration-200" style={{ width: cap * s, height: cap * s, background: "radial-gradient(circle at 34% 28%, #fff 0 7%, #EE7FAA 22%, #D6246E 100%)" }} />
      </div>
      <label htmlFor="boy" className="mt-5 flex items-baseline justify-between text-gri">
        <span>Boyun</span><span className="text-xl font-bold text-murekkep">{boy} cm</span>
      </label>
      <input id="boy" type="range" min={145} max={205} value={boy} onChange={(e) => setBoy(+e.target.value)} className="mt-2 w-full accent-vurgu" />
      <p className="mt-4 text-lg" aria-live="polite">Sana uygun ölçü <strong>{cap} cm</strong>.</p>
      <Link href={`/pilates-topu/${cap}-cm`} className="btn mt-4 w-full">{cap} cm topları incele</Link>
    </div>
  );
}
