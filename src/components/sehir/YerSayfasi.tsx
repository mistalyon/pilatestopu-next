import Link from "next/link";
import EmptyStudioForm from "@/components/EmptyStudioForm";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import Yol from "@/components/Yol";
import { Kartlar, Sss, jsonld } from "@/components/urun/UrunSayfasi";
import { SITE, bulSlug } from "@/lib/urunler";
import type { YaziOzet } from "@/lib/yazi";

export type Salon = { id: string | number; name: string; slug: string; address?: string | null; phone?: string | null };
type P = { ad: string; il: { ad: string; slug: string }; yol: string; aciklama?: string | null; salonlar: Salon[]; ilSalonlari?: Salon[]; yerler: { ad: string; h: string }[]; yerBaslik: string; diger?: { ad: string; h: string }[]; icerik?: string | null; yazilar?: YaziOzet[] };

export function SalonKarti({ s }: { s: Salon }) {
  return (
    <Link href={`/salon/${s.slug}`} className="kart group flex h-full flex-col p-6 hover:border-murekkep">
      <strong className="text-xl group-hover:text-vurgu">{s.name}</strong>
      {s.address && <span className="mt-2 text-gri">{s.address}</span>}
      <span className="mt-auto pt-4 font-semibold underline decoration-vurgu underline-offset-4">Stüdyoyu incele</span>
    </Link>
  );
}
const TURLER: [string, string, string][] = [
  ["Reformer pilates", "Yaylı alette ayarlanabilir dirençle çalışmak isteyenler", "Aynı anda kaç kişi alette olacak?"],
  ["Mat pilates", "Temel teknik öğrenmek ve evde devam etmek isteyenler", "Seviyeme göre ayrı grup var mı?"],
  ["Klinik pilates", "Ağrı, sakatlık veya ameliyat sonrası dönenler", "Dersi fizyoterapist mi veriyor?"],
  ["Hamile pilatesi", "Doktor onayı almış anne adayları", "Eğitmenin hamile pilatesi eğitimi var mı?"],
  ["Birebir ders", "Özel hedefi veya sağlık durumu olanlar", "Program bana göre yazılı hazırlanıyor mu?"],
];
const ILK: [string, string][] = [
  ["Kısa görüşme", "Eğitmen hedefini, sağlık geçmişini ve daha önce hangi sporu yaptığını sorar. Sormuyorsa sen anlat."],
  ["Nefes ve duruş", "Nefes, kaburga ve leğen kemiği konumu gösterilir. İlk derste zor hareket beklenmez."],
  ["Temel hareketler", "Bacak itişi, köprü ve kürek kemiği hareketleri gibi başlangıç çalışmaları yapılır."],
  ["Değerlendirme", "Ders sonunda hangi grupta, haftada kaç gün devam edeceğin konuşulur."],
];

export default function YerSayfasi({ ad, il, yol, aciklama, salonlar, ilSalonlari = [], yerler, yerBaslik, diger = [], icerik, yazilar = [] }: P) {
  const semt = ad !== il.ad, yer = semt ? `${ad} bölgesinde` : `${ad} ilinde`;
  const sss: [string, string][] = [
    [`${ad} için pilates stüdyosu nasıl bulurum?`, salonlar.length ? `${yer} ${salonlar.length} stüdyo PilatesTopu'nda kayıtlı. Sayfalarını inceleyebilir veya ders türünü ve saatini yazıp senin yerine sormamızı isteyebilirsin.` : `${yer} henüz doğrulanmış stüdyo kaydımız yok. Ders talebi bırakırsan ders türün ve saatine uyan stüdyoları senin için arıyoruz.`],
    [`${ad} pilates ders ücretleri neye göre değişir?`, "Ücreti ders türü, gruptaki kişi sayısı, eğitmenin deneyimi, paket süresi ve semt belirler. Karşılaştırırken aylık toplamı değil ders başına düşen tutarı ve telafi hakkını sor."],
    ["Haftada kaç gün pilates yapmalıyım?", "Yeni başlayanlar için haftada iki gün iyi bir başlangıçtır. Dersler arasında en az bir gün dinlenmek toparlanmayı kolaylaştırır."],
    ["Deneme dersine ne götürmeliyim?", "Rahat kıyafet, kaymaz çorap, su ve küçük bir havlu yeterli. Mat genelde stüdyoda bulunur, yine de önceden sor."],
    [`${ad} stüdyomu nasıl eklerim?`, "Stüdyonu ekle sayfasındaki 6 kısa adımı doldur. Bilgileri telefonla doğruladıktan sonra sayfan yayına girer. Kayıt ücretsizdir."],
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: `${ad} pilates stüdyoları`, url: SITE + yol, inLanguage: "tr", ...(salonlar.length ? { mainEntity: { "@type": "ItemList", itemListElement: salonlar.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE}/salon/${s.slug}` })) } } : {}) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sss.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ];
  return (
    <div className="kap space-y-16 py-8 sm:py-12">
      <section>
        <Yol y={[["Stüdyolar", "/p-c"], ...(semt ? [[il.ad, `/p-c/${il.slug}`] as [string, string]] : []), [ad, yol]]} />
        <h1 className="baslik text-4xl sm:text-6xl">{ad} pilates stüdyoları</h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-gri">{aciklama || `${yer} reformer, mat ve klinik pilates dersi arıyorsan stüdyoları incele ya da ne aradığını yaz, senin yerine soralım.`}</p>
        <div className="mt-6 flex flex-wrap gap-3"><SohbetDugmesi akis="ders" bilgi={{ sehir: il.ad, ...(semt ? { "İlçe veya semt": ad } : {}) }}>Bana ders bul</SohbetDugmesi><Link href="/studyonu-ekle" className="btn-acik">Stüdyonu ekle</Link></div>
      </section>

      <section><h2 className="baslik mb-5 text-3xl">{ad} stüdyo listesi</h2>
        {salonlar.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{salonlar.map((s) => <SalonKarti key={s.id} s={s} />)}</div> : <EmptyStudioForm locationName={ad} />}
        {semt && ilSalonlari.length > 0 && <><h3 className="mb-3 mt-8 text-xl font-bold">{il.ad} ilindeki diğer stüdyolar</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ilSalonlari.map((s) => <SalonKarti key={s.id} s={s} />)}</div></>}
      </section>

      {yerler.length > 0 && <Etiketler b={yerBaslik} l={yerler} />}

      <section><h2 className="baslik text-3xl">Hangi ders sana uygun?</h2>
        <div className="kart mt-5 overflow-x-auto"><table className="tablo"><thead><tr><th scope="col">Ders</th><th scope="col">Kime uygun</th><th scope="col">Kayıttan önce sor</th></tr></thead>
          <tbody>{TURLER.map(([a, b, c]) => <tr key={a}><th scope="row" className="!text-base !text-murekkep">{a}</th><td className="min-w-[13rem] text-gri">{b}</td><td className="min-w-[13rem]">{c}</td></tr>)}</tbody></table></div></section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div><h2 className="baslik text-3xl">Stüdyo seçerken bakılacaklar</h2><ul className="mt-4 space-y-3">{["Eğitmenin pilates eğitimi ve kaç yıldır ders verdiği", "Grup dersinde en fazla kaç kişi olduğu", "Deneme dersi verilip verilmediği", "İptal ve telafi kuralı: kaç saat önce haber vermen gerektiği", "Paketin son kullanma süresi ve dondurma hakkı", "Aletlerin bakımı, yayların durumu ve alanın temizliği", "Eve veya işe uzaklık. Yolu uzun olan stüdyo en çabuk bırakılan stüdyodur."].map((x) => <li key={x} className="flex gap-3"><span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-vurgu" aria-hidden="true" /><span className="leading-relaxed">{x}</span></li>)}</ul></div>
        <div><h2 className="baslik text-3xl">İlk ders nasıl geçer?</h2><ol className="mt-4 space-y-4">{ILK.map(([b, m], i) => <li key={b} className="flex gap-4"><span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-murekkep text-sm font-bold text-white" aria-hidden="true">{i + 1}</span><span><strong className="block">{b}</strong><span className="leading-relaxed text-gri">{m}</span></span></li>)}</ol></div>
      </section>

      {icerik && <section className="kart p-6 sm:p-10"><div className="prose prose-lg max-w-[75ch] prose-headings:font-display prose-headings:text-murekkep prose-a:text-vurgu" dangerouslySetInnerHTML={{ __html: icerik }} /><p className="mt-8 border-t border-cizgi pt-5 text-sm text-gri">Rehberde geçen ders tutarları genel bilgidir, belirli bir stüdyonun fiyatı değildir. Güncel ücreti stüdyodan öğren.</p></section>}

      {yazilar.length > 0 && <section><h2 className="baslik mb-5 text-3xl">{ad} hakkında yazılar</h2><ul className="kart divide-y divide-cizgi">{yazilar.map((y) => <li key={y.slug}><Link href={`/blog/${y.slug}`} className="block px-6 py-4 text-lg font-semibold hover:text-vurgu">{y.title}</Link></li>)}</ul></section>}

      <section><h2 className="baslik text-3xl">Evde çalışmak istersen</h2><p className="mb-5 mt-2 text-gri">Dersler arasında evde kullanabileceğin temel malzemeler.</p><Kartlar urunler={["65-cm", "pilates-mati", "pilates-bandi", "pilates-cemberi"].map(bulSlug)} /></section>
      <Sss sss={sss} />
      {diger.length > 0 && <Etiketler b="Diğer şehirler" l={diger} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}
export const Etiketler = ({ b, l }: { b: string; l: { ad: string; h: string }[] }) => <section><h2 className="baslik mb-4 text-3xl">{b}</h2><div className="flex flex-wrap gap-2">{l.map((x) => <Link key={x.h} href={x.h} className="rounded-full border border-cizgi bg-white px-4 py-2 font-semibold hover:border-murekkep">{x.ad}</Link>)}</div></section>;
