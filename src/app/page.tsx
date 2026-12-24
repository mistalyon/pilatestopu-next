import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { SITE, bulSlug } from "@/lib/urunler";
import { Kartlar, jsonld } from "@/components/urun/UrunSayfasi";
import BoyBul from "@/components/urun/BoyBul";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { Ara } from "@/components/layout/Header";

export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: SITE } };

const top = ["65-cm", "55-cm", "75-cm", "kucuk", "fistik", "dikenli", "bosu", "hamile"].map(bulSlug);
const ev = ["pilates-mati", "pilates-bandi", "pilates-cemberi", "foam-roller"].map(bulSlug);
const SEHIR = [["İstanbul", "istanbul"], ["Ankara", "ankara"], ["İzmir", "izmir"], ["Antalya", "antalya"], ["Bursa", "bursa"], ["Eskişehir", "eskisehir"], ["Adana", "adana"], ["Konya", "konya"]];
const YAZI = [["reformer-pilates-nedir", "Reformer pilates nedir?"], ["pilates-topu-hareketleri-rehberi", "Pilates topu hareketleri"], ["pilates-ile-zayiflama", "Pilates ile zayıflama"], ["hamile-pilatesi-rehberi", "Hamile pilatesi rehberi"]];

const ld = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "PilatesTopu", url: SITE, inLanguage: "tr-TR", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: SITE + "/ara?q={search_term_string}" }, "query-input": "required name=search_term_string" } },
  { "@context": "https://schema.org", "@type": "Organization", name: "PilatesTopu", url: SITE, logo: SITE + "/images/logo.svg", contactPoint: { "@type": "ContactPoint", telephone: "+90-544-673-22-02", contactType: "customer service", areaServed: "TR", availableLanguage: "Turkish" } },
];

export default async function Home() {
  const { data: salonlar } = await supabase.from("places").select("name, slug, address").limit(6);
  return (
    <div className="kap space-y-16 py-8 sm:space-y-20 sm:py-12">
      <section className="grid items-center gap-8 lg:grid-cols-[1fr_400px] lg:gap-12">
        <div>
          <h1 className="baslik text-[2.6rem] sm:text-6xl">Pilates topunu, aletini ve stüdyonu bul</h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-gri">Boyuna uygun topu seç, ürün fiyatlarını karşılaştır, reformerini sat veya şehrinde ders ara.</p>
          <Suspense><Ara className="mt-7 max-w-xl" /></Suspense>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            {[["65 cm pilates topu", "/pilates-topu/65-cm"], ["Reformer fiyatları", "/urunler/reformer-pilates-aleti"], ["İkinci el reformer", "/urunler/ikinci-el-reformer"]].map(([a, h]) => <Link key={h} href={h} className="underline decoration-vurgu decoration-2 underline-offset-4 hover:text-vurgu">{a}</Link>)}
          </div>
        </div>
        <Suspense><BoyBul /></Suspense>
      </section>

      <section><Baslik b="Pilates topu" h="/pilates-topu" l="Tüm toplar" /><Kartlar urunler={top} /></section>

      <section className="grid gap-4 md:grid-cols-2">
        {[["reformer-pilates-aleti", "Reformer mı alıyorsun?", "Yeni modellerin fiyatları, ölçüleri ve satıcıya sorulacaklar."], ["ikinci-el-reformer", "Reformerini satıyor musun?", "Alet türü, durumu ve şehri bırak. İlan ücreti yok."]].map(([s, b, m]) => {
          const u = bulSlug(s);
          return <Link key={s} href={`/urunler/${s}`} className="kart p-7 hover:border-murekkep"><h2 className="baslik text-2xl">{b}</h2><p className="mt-2 text-gri">{m}</p><span className="btn mt-5">{u.ad}</span></Link>;
        })}
      </section>

      <section><Baslik b="Ev için pilates malzemeleri" h="/urunler" l="Tüm ürünler" /><Kartlar urunler={ev} /></section>

      <section>
        <Baslik b="Şehrinde pilates" h="/p-c" l="Tüm şehirler" />
        <div className="flex flex-wrap gap-2">{SEHIR.map(([a, s]) => <Link key={s} href={`/p-c/${s}`} className="rounded-full border border-cizgi bg-white px-5 py-2.5 font-semibold hover:border-murekkep">{a}</Link>)}</div>
        {!!salonlar?.length && <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{salonlar.map((s) => <li key={s.slug}><Link href={`/salon/${s.slug}`} className="kart block h-full p-5 hover:border-murekkep"><strong>{s.name}</strong>{s.address && <span className="mt-1 block text-sm text-gri">{s.address}</span>}</Link></li>)}</ul>}
      </section>

      <section className="grid gap-8 rounded-3xl bg-murekkep p-7 text-white sm:p-12 lg:grid-cols-[1fr_1fr]">
        <div><h2 className="baslik text-3xl sm:text-4xl">Pilates stüdyon mu var?</h2><p className="mt-3 max-w-[48ch] text-lg text-white/80">6 kısa adımda kendi sayfanı hazırla. Kayıt ücretsiz, yazarken sayfanın nasıl görüneceğini izlersin.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/studyonu-ekle" className="btn">Stüdyonu ekle</Link><SohbetDugmesi akis="toptan" className="inline-flex min-h-[48px] items-center rounded-xl border border-white/40 px-6 font-semibold hover:border-white">Ekipman teklifi al</SohbetDugmesi></div></div>
        <ul className="space-y-4 self-center">{["Derslerin, olanakların ve saatlerin tek sayfada", "Şehir ve ilçe listelerinde görünürsün", "Şehrinde ders arayanların taleplerinden haberin olur", "Kullanmadığın aletler için alıcı arayabilirsin"].map((x) => <li key={x} className="flex gap-3 text-lg"><span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-vurgu" aria-hidden="true" />{x}</li>)}</ul>
      </section>

      <section><Baslik b="Pilates rehberi" h="/blog" l="Tüm yazılar" />
        <ul className="kart divide-y divide-cizgi">{YAZI.map(([s, a]) => <li key={s}><Link href={`/blog/${s}`} className="block px-6 py-4 text-lg font-semibold hover:text-vurgu">{a}</Link></li>)}</ul></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}

function Baslik({ b, h, l }: { b: string; h: string; l: string }) {
  return <div className="mb-5 flex items-baseline justify-between gap-4"><h2 className="baslik text-3xl">{b}</h2><Link href={h} className="whitespace-nowrap font-semibold underline decoration-vurgu underline-offset-4">{l}</Link></div>;
}
