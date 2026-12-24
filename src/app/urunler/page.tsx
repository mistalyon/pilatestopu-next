import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Kartlar, Sss, jsonld } from "@/components/urun/UrunSayfasi";
import TalepFormu from "@/components/urun/TalepFormu";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { SITE, URUNLER, bulSlug, enAz, enCok, tl, yol } from "@/lib/urunler";

const URL_ = SITE + "/urunler";
const title = "Pilates Ürünleri ve Pilates Aletleri: Fiyatlar ve Seçim";
const description = "Pilates topu, mat, bant, çember, foam roller, reformer ve cadillac. Pilates aletleri ve malzemeleri için fiyat örnekleri ve seçim rehberi.";
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: URL_ }, openGraph: { title, description, url: URL_, type: "website", locale: "tr_TR", siteName: "PilatesTopu" } };

const buyuk = ["reformer-pilates-aleti", "ikinci-el-reformer", "cadillac-pilates-aleti", "pilates-sandalyesi"].map(bulSlug);
const ev = ["pilates-mati", "pilates-bandi", "pilates-cemberi", "foam-roller", "pilates-seti", "pilates-corabi", "bosu", "kucuk"].map(bulSlug);
const top = ["55-cm", "65-cm", "75-cm", "fistik"].map(bulSlug);
const sss: [string, string][] = [
  ["Pilates aletleri nelerdir?", "Büyük aletler reformer, cadillac, tower ve pilates sandalyesidir. Küçük aletler pilates topu, mini top, pilates bandı, pilates çemberi, foam roller ve bosudur."],
  ["Evde pilates için hangi alet alınmalı?", "Önce 10 mm mat, sonra pilates bandı, ardından boyuna uygun pilates topu. Reformer ancak düzenli kullanacaksan ve yerin uygunsa mantıklıdır."],
  ["Pilates malzemeleri toptan nereden alınır?", "Stüdyo, okul ve klinik alımları için ürün, adet ve şehir bilgisini formla bırak; tedarikçilerden teklif toplamana yardımcı olalım."],
];

export default function Page() {
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: URL_, inLanguage: "tr-TR", mainEntity: { "@type": "ItemList", itemListElement: URUNLER.map((u, i) => ({ "@type": "ListItem", position: i + 1, name: u.ad, url: SITE + yol(u) })) } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE }, { "@type": "ListItem", position: 2, name: "Pilates ürünleri", item: URL_ }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sss.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ];
  return (
    <div className="kap space-y-14 py-8 sm:py-12">
      <div><h1 className="baslik text-5xl sm:text-6xl">Pilates ürünleri</h1>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed">Pilates aletleri ve malzemeleri iki gruba ayrılır: evde kullanılan küçük ekipmanlar (top, mat, bant, çember, rulo) ve stüdyo aletleri (reformer, cadillac, sandalye). Her üründe ne işe yaradığını, nasıl seçildiğini ve gördüğümüz fiyatları bulursun.</p><div className="mt-6 flex flex-wrap gap-3"><SohbetDugmesi akis="al">Bana uygununu bul</SohbetDugmesi><SohbetDugmesi akis="toptan" className="btn-acik">Stüdyom için teklif al</SohbetDugmesi></div></div>
      <section><div className="mb-4 flex items-baseline justify-between"><h2 className="baslik text-3xl">Pilates topu</h2><Link href="/pilates-topu" className="font-semibold underline decoration-vurgu underline-offset-4">Tüm toplar</Link></div><Kartlar urunler={top} /></section>
      <section><h2 className="baslik mb-4 text-3xl">Ev için pilates malzemeleri</h2><Kartlar urunler={ev} /></section>
      <section><h2 className="baslik mb-4 text-3xl">Reformer ve büyük aletler</h2><Kartlar urunler={buyuk} /></section>
      <Metin />
      <div className="grid gap-12 lg:grid-cols-[1fr_400px]"><Sss sss={sss} /><Suspense><TalepFormu urun="Pilates ürünleri" /></Suspense></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}

const YAZI: [string, string[]][] = [
  ["Evde başlayacaklar", ["İlk alışveriş için kaymaz bir mat ve uzun bir direnç bandı yeterlidir. Bu ikisiyle karın, sırt, kalça ve omuz için tam bir program yapılabilir. Üçüncü sırada boyuna uygun pilates topu gelir.", "Set almak pratik görünür ama setlerdeki mat çoğu zaman incedir. Önce mat kalınlığına, sonra bandın direncine bak."]],
  ["Düzenli çalışanlar", ["Haftada üç gün ve üzeri çalışıyorsan çember, foam roller ve mini top aynı hareketleri zorlaştırmanın ucuz yoludur. Her ay yeni bir ürün almak yerine elindekiyle dört hafta çalışıp eksik kaldığın yeri gör.", "Kaymaz çorap küçük bir ayrıntı gibi durur, fakat ayakta dengede ve reformerde güvenliği doğrudan etkiler."]],
  ["Eve reformer almak", ["Reformer hem yer hem bütçe ister. Almadan önce birkaç ders alıp aleti gerçekten kullanacağından emin ol. Boyunun rayla uyumuna, yay sayısına ve yedek parça bulunabilirliğine bak.", "Bütçe sınırdaysa bakımlı bir ikinci el, düşük kaliteli bir yeniden daha iyi olabilir. Yerinde deneyerek al."]],
  ["Stüdyo açanlar", ["Alet sayısını alanın metrekaresinden önce ders planına göre belirle. Aynı saatte kaç kişi alacağın, kaç alete ihtiyacın olduğunu söyler.", "Teklif isterken nakliye, kurulum, eğitim, garanti süresi ve yay değişim bedelini ayrı satırlarda iste. Teklifleri ancak o zaman karşılaştırabilirsin."]],
];
function Metin() {
  return (
    <>
      <section><h2 className="baslik text-3xl">Fiyatlar yan yana</h2><p className="mt-2 text-gri">2026 içinde Türkiye&apos;deki internet mağazalarında gördüğümüz örneklerdir ve değişebilir.</p>
        <div className="kart mt-5 overflow-x-auto"><table className="tablo"><thead><tr><th scope="col">Ürün</th><th scope="col">Gördüğümüz aralık</th></tr></thead><tbody>{URUNLER.filter((u) => u.fiyat).map((u) => <tr key={u.slug}><td><Link href={yol(u)} className="font-semibold hover:text-vurgu">{u.ad}</Link></td><td>{enAz(u) === enCok(u) ? tl(enAz(u)!) : `${tl(enAz(u)!)} - ${tl(enCok(u)!)}`}</td></tr>)}</tbody></table></div></section>
      <section><h2 className="baslik text-3xl">Ne alacağına nasıl karar verirsin?</h2><div className="mt-6 grid gap-x-12 gap-y-10 lg:grid-cols-2">{YAZI.map(([b, p]) => <div key={b}><h3 className="text-xl font-bold">{b}</h3>{p.map((x) => <p key={x} className="mt-2 max-w-[65ch] text-[17px] leading-relaxed text-gri">{x}</p>)}</div>)}</div></section>
    </>
  );
}
