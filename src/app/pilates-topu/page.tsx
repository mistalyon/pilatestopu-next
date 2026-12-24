import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BoyTablosu, Kartlar, Sss, jsonld } from "@/components/urun/UrunSayfasi";
import BoyBul from "@/components/urun/BoyBul";
import TalepFormu from "@/components/urun/TalepFormu";
import { SITE, URUNLER, KAYNAK, tl, yol } from "@/lib/urunler";

const URL_ = SITE + "/pilates-topu";
const title = "Pilates Topu: Boya Göre Seçim, Çeşitleri ve Fiyatları";
const description = "Hangi pilates topu sana uygun? Boya göre ölçü hesaplama, 55, 65, 75 ve 85 cm toplar, fıstık, dikenli, bosu ve mini top fiyatları.";
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: URL_ }, openGraph: { title, description, url: URL_, type: "website", locale: "tr_TR", siteName: "PilatesTopu" } };

const toplar = URUNLER.filter((u) => u.grup === "top");
const aralik = toplar.filter((u) => u.fiyat).map((u) => ({ u, min: Math.min(...u.fiyat!.map((f) => f.tl)), max: Math.max(...u.fiyat!.map((f) => f.tl)), k: [...new Set(u.fiyat!.map((f) => KAYNAK[f.kaynak]))].join(", ") }));
const sss: [string, string][] = [
  ["Pilates topu kaç cm olmalı?", "Boyuna göre: 165 cm ve altı için 55 cm, 166-179 cm için 65 cm, 180-190 cm için 75 cm, daha uzun boylar için 85 cm."],
  ["Pilates topu ne kadar?", "Aralık 2026'da gördüğümüz 65 cm toplar 348 TL ile 799,90 TL arasındaydı. 20-25 cm mini toplar 123 TL'den, bosu topları yaklaşık 1.500 TL'den başlıyordu."],
  ["Pilates topu nerede satılır?", "Spor mağazalarında, internetteki pazaryerlerinde ve dönemsel olarak zincir marketlerde satılır. Nereden alırsan al, kutuda çap, taşıma kapasitesi ve anti-burst bilgisini ara."],
  ["Pilates topu kaç kilo taşır?", "Modele göre değişir ve kutuda yazar. İki değer verilmişse hareketli kullanım değerini esas al; kapasite yazmayan topu alma."],
  ["Pilates topu patlar mı?", "Anti-burst toplar delindiğinde birden patlamaz, havasını yavaş bırakır. Yine de sivri eşyalardan ve sıcak radyatörden uzak tut."],
  ["En iyi pilates topu markası hangisi?", "Tek bir en iyi marka yok. Doğru çap, yazılı taşıma kapasitesi, anti-burst yapı ve pompanın dahil olması markadan önce gelir."],
];

export default function Page() {
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: URL_, inLanguage: "tr-TR", mainEntity: { "@type": "ItemList", itemListElement: toplar.map((u, i) => ({ "@type": "ListItem", position: i + 1, name: u.ad, url: SITE + yol(u) })) } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE }, { "@type": "ListItem", position: 2, name: "Pilates topu", item: URL_ }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sss.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ];
  return (
    <div className="kap space-y-16 py-8 sm:py-12">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_400px]">
        <div className="lg:pt-8">
          <h1 className="baslik text-5xl sm:text-6xl">Pilates topu</h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">Pilates topu boya göre seçilir: 165 cm ve altı için 55 cm, 166-179 cm için 65 cm, 180-190 cm için 75 cm, daha uzunlar için 85 cm. Üzerine oturduğunda dizlerin yaklaşık 90 derece bükülmeli ve ayakların yere tam basmalı.</p>
          <div className="mt-6"><BoyTablosu /></div>
        </div>
        <Suspense><BoyBul baslik="Boyunu seç, topunu bul" /></Suspense>
      </div>
      <section><h2 className="baslik mb-4 text-3xl">Pilates topu çeşitleri</h2><Kartlar urunler={toplar} /></section>
      <section>
        <h2 className="baslik text-3xl">Pilates topu fiyatları</h2>
        <div className="kart mt-4 overflow-x-auto"><table className="tablo">
          <caption className="sr-only">Pilates topu türlerine göre fiyat aralığı</caption>
          <thead><tr><th scope="col">Tür</th><th scope="col">Gördüğümüz aralık</th><th scope="col">Nerede</th></tr></thead>
          <tbody>{aralik.map(({ u, min, max, k }) => <tr key={u.slug}><td><Link href={yol(u)} className="font-semibold underline decoration-cizgi underline-offset-4 hover:decoration-vurgu">{u.ad}</Link></td><td>{min === max ? tl(min) : `${tl(min)} - ${tl(max)}`}</td><td className="text-gri">{k}</td></tr>)}</tbody>
        </table></div>
        <p className="mt-3 text-sm text-gri">2026 içinde gördüğümüz örnek fiyatlardır, değişebilir. Bu ürünleri biz satmıyoruz.</p>
      </section>
      <div className="grid gap-12 lg:grid-cols-[1fr_400px]"><Sss sss={sss} /><Suspense><TalepFormu urun="Pilates topu" /></Suspense></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}
