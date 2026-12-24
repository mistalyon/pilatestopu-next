import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { URUNLER } from "@/lib/urunler";
import { Kartlar } from "@/components/urun/UrunSayfasi";
import { Ara } from "@/components/layout/Header";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Arama", robots: { index: false, follow: true } };

const sade = (s: string) => s.toLocaleLowerCase("tr").replace(/[ıİ]/g, "i").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ğ/g, "g");
const BOS = new Set(["pilates", "fiyat", "fiyati", "fiyatlari", "satin", "al", "en", "iyi", "ucuz", "cm"]);

export default async function Page({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const q = String([searchParams.q ?? ""].flat()[0]).trim().slice(0, 80);
  const tum = sade(q).split(/[^a-z0-9]+/).filter(Boolean);
  const k = tum.filter((x) => !BOS.has(x));
  const ara = k.length ? k : tum;
  const puan = (m: string) => ara.filter((x) => m.includes(x)).length;
  const urunler = !ara.length ? [] : URUNLER.map((u) => ({ u, p: puan(sade(u.ad + " " + u.h1)) * 3 + puan(sade(u.desc)) }))
    .filter((x) => x.p > 0).sort((a, b) => b.p - a.p).slice(0, 8).map((x) => x.u);
  // PostgREST süzgecine yalnız harf ve rakam gider.
  const temiz = q.replace(/[^\p{L}\p{N} ]/gu, "").trim();
  const [s, y] = temiz.length > 1 ? await Promise.all([
    supabase.from("cities").select("name, slug").in("slug", tum).limit(5),
    supabase.from("blog_posts").select("title, slug").eq("status", "published").ilike("title", `%${temiz}%`).limit(12),
  ]) : [{ data: null }, { data: null }];
  const bos = !urunler.length && !s.data?.length && !y.data?.length;
  return (
    <div className="kap space-y-10 py-8 sm:py-12">
      <div><h1 className="baslik text-4xl">{q ? `"${q}" için sonuçlar` : "Arama"}</h1><Suspense><Ara className="mt-5 max-w-xl" /></Suspense></div>
      {bos && q && <p className="text-lg text-gri">Sonuç bulamadık. <Link href="/urunler" className="underline">Tüm ürünlere</Link> veya <Link href="/p-c" className="underline">şehirlere</Link> bakabilirsin.</p>}
      {!!s.data?.length && <section><h2 className="baslik mb-3 text-2xl">Şehirler</h2><div className="flex flex-wrap gap-2">{s.data.map((c) => <Link key={c.slug} href={`/p-c/${c.slug}`} className="btn-acik">{c.name} pilates stüdyoları</Link>)}</div></section>}
      {!!urunler.length && <section><h2 className="baslik mb-3 text-2xl">Ürünler</h2><Kartlar urunler={urunler} /></section>}
      {!!y.data?.length && <section><h2 className="baslik mb-3 text-2xl">Rehber</h2><ul className="kart divide-y divide-cizgi">{y.data.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="block px-5 py-3.5 font-semibold hover:text-vurgu">{p.title}</Link></li>)}</ul></section>}
    </div>
  );
}
