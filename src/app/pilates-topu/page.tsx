import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BoyTablosu, Kartlar, Sss, jsonld } from "@/components/urun/UrunSayfasi";
import BoyBul from "@/components/urun/BoyBul";
import TalepFormu from "@/components/urun/TalepFormu";
import { SITE, TOP_SSS, URUNLER, enAz, enCok, tl, yol } from "@/lib/urunler";

const URL_ = SITE + "/pilates-topu";
const title = "Pilates Topu: Boya Göre Seçim, Çeşitleri ve Fiyatları";
const description = "Hangi pilates topu sana uygun? Boya göre ölçü hesaplama, 55, 65, 75 ve 85 cm toplar, fıstık, dikenli, bosu ve mini top fiyatları.";
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: URL_ }, openGraph: { title, description, url: URL_, type: "website", locale: "tr_TR", siteName: "PilatesTopu" } };

const toplar = URUNLER.filter((u) => u.grup === "top");
const fiyatli = toplar.filter((u) => u.fiyat);
const sss = TOP_SSS;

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
          <thead><tr><th scope="col">Tür</th><th scope="col">Gördüğümüz aralık</th><th scope="col">Kime uygun</th></tr></thead>
          <tbody>{fiyatli.map((u) => <tr key={u.slug}><td><Link href={yol(u)} className="font-semibold underline decoration-cizgi underline-offset-4 hover:decoration-vurgu">{u.ad}</Link></td><td>{enAz(u) === enCok(u) ? tl(enAz(u)!) : `${tl(enAz(u)!)} - ${tl(enCok(u)!)}`}</td><td className="text-gri">{u.ozet[0][1]}</td></tr>)}</tbody>
        </table></div>
        <p className="mt-3 text-sm text-gri">2026 içinde Türkiye'deki internet mağazalarında gördüğümüz örneklerdir, değişebilir.</p>
      </section>
      <HubMetni />
      <div className="grid gap-12 lg:grid-cols-[1fr_400px]"><Sss sss={sss} /><Suspense><TalepFormu urun="Pilates topu" /></Suspense></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}

function HubMetni() {
  return (
    <section className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
      {METIN.map(([b, ps]) => <div key={b}><h2 className="baslik text-2xl sm:text-3xl">{b}</h2>{ps.map((x) => <p key={x} className="mt-3 max-w-[65ch] text-[17px] leading-relaxed text-gri">{x}</p>)}</div>)}
    </section>
  );
}
const METIN: [string, string[]][] = [
  ["Pilates topu ne işe yarar?", ["Pilates topu, altına aldığın yüzeyi hareketli hale getirir. Vücudun dengeyi korumak için karın, bel ve kalça çevresindeki kasları sürekli küçük düzeltmelerle çalıştırır. Aynı topla kuvvet, esneme, denge ve oturma çalışması yapılabilir.", "Tek başına kilo verdirmez; düzenli hareket, beslenme ve uyku ile birlikte anlamlı olur."]],
  ["Hangi top türünü seçmeliyim?", ["Tek top alacaksan boyuna uygun yuvarlak topla başla. Denge konusunda çekiniyorsan fıstık top, ayakta denge ve bacak çalışacaksan bosu, iç bacak ve karın detayı için mini top uygundur.", "Dikenli top kaymayı azaltır ve masaj hissi verir. Hamilelikte ayrı bir top gerekmez, boyuna uygun ve anti-burst yapıda bir top yeterlidir."]],
  ["Anti-burst ne demek?", ["Anti-burst, topun delindiğinde balon gibi patlamak yerine havasını yavaş bırakmasını anlatır. Üzerinde oturan kişinin aniden yere düşme tehlikesini azaltır.", "Bu özellik topu delinmez yapmaz. Yerdeki sivri nesneleri yine kontrol etmen ve taşıma kapasitesine uyman gerekir."]],
  ["Topu doğru şişirmek neden önemli?", ["Aynı top 5 cm eksik şişirildiğinde bir alt ölçü gibi davranır. Duvara çap kadar yükseklikte bant yapıştırıp ölçmek, gözle bakmaktan çok daha güvenilirdir.", "Yeni topu önce yüzde 80 şişir, bir gün beklet ve sonra tamamla. Malzeme esner ve gerçek ölçüsüne oturur."]],
  ["Güvenli kullanım", ["Kaymayan bir zeminde, çıplak ayakla ve ilk günlerde duvarın yanında çalış. Topun üzerinde ayakta durma. Ağrı, baş dönmesi veya uyuşma hissedersen bırak.", "Bel fıtığı, yeni ameliyat, gebelik veya denge sorunu varsa başlamadan önce doktoruna ya da fizyoterapistine danış."]],
  ["Ne zaman değiştirmeli?", ["Yüzeyde çatlak, beyaz çizgi veya şişkinlik gördüğünde topu bırak. Birkaç günde bir inen topta önce tıpayı değiştir; sorun sürüyorsa gözle görünmeyen bir delik vardır.", "Yamalanmış topu oturma ve yatma için kullanma."]],
];
