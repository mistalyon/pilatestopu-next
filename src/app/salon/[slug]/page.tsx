import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Yol from "@/components/Yol";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { SalonKarti } from "@/components/sehir/YerSayfasi";
import { jsonld } from "@/components/urun/UrunSayfasi";
import { meta } from "@/lib/meta";
import { duzMetin, sayfaBasligi } from "@/lib/yazi";
import { SITE } from "@/lib/urunler";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type P = { params: { slug: string } };
const bul = async (slug: string) => (await supabase.from("places").select("*, cities(name, slug)").eq("slug", slug).single()).data;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await bul(params.slug);
  if (!p) return { title: "Stüdyo bulunamadı" };
  const il = p.cities?.name || "";
  return meta(sayfaBasligi(`${p.name}, ${il} Pilates Stüdyosu`).absolute, `${p.name}, ${il}: adres, telefon ve ders bilgisi. Deneme dersi veya program sormak için talep bırak.`, `/salon/${p.slug}`);
}
export default async function Page({ params }: P) {
  const p = await bul(params.slug);
  if (!p) notFound();
  const il = p.cities?.name || "", ilS = p.cities?.slug || "";
  const [{ data: tur }, { data: diger }] = await Promise.all([
    supabase.from("place_place_types").select("place_types(name)").eq("place_id", p.id),
    supabase.from("places").select("id, name, slug, address, phone").eq("city_id", p.city_id).neq("slug", p.slug).limit(3),
  ]);
  const turler = (tur || []).map((t: any) => t.place_types?.name).filter(Boolean) as string[];
  const yorum = p.rating && p.review_count > 0, web = /^https?:\/\//.test(p.website || "") ? p.website : null;
  const harita = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.address || il}`)}`;
  const ld = [{ "@context": "https://schema.org", "@type": "SportsActivityLocation", name: p.name, url: `${SITE}/salon/${p.slug}`, address: { "@type": "PostalAddress", streetAddress: p.address || undefined, addressLocality: il, addressCountry: "TR" }, telephone: p.phone || undefined, image: p.featured_image || undefined, ...(yorum ? { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.review_count, bestRating: 5 } } : {}) }];
  return (
    <div className="kap space-y-14 py-8 sm:py-12">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <Yol y={[["Stüdyolar", "/p-c"], [il, `/p-c/${ilS}`], [p.name, `/salon/${p.slug}`]]} />
          <h1 className="baslik text-4xl sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-lg text-gri">{il} pilates stüdyosu{yorum ? `, ${p.review_count} değerlendirmede ${p.rating} puan` : ""}</p>
          {turler.length > 0 && <p className="mt-4 flex flex-wrap gap-2">{turler.map((t) => <span key={t} className="rounded-full border border-cizgi bg-white px-3 py-1.5 font-semibold">{t}</span>)}</p>}
          {p.featured_image && <img src={p.featured_image} alt={`${p.name} stüdyosu`} className="mt-7 w-full rounded-2xl" />}
          {p.description && <><h2 className="baslik mt-10 text-3xl">Stüdyo hakkında</h2><p className="mt-3 max-w-[68ch] whitespace-pre-line text-[17px] leading-relaxed text-gri">{duzMetin(p.description)}</p></>}
          <h2 className="baslik mt-10 text-3xl">Aramadan önce hazırla</h2>
          <ul className="mt-4 space-y-3">{["Hangi günler ve saatler sana uygun? İki seçenek söylemek yer bulmayı kolaylaştırır.", "Reformer, mat veya klinik pilates derslerinden hangisini istiyorsun?", "Birebir mi, küçük grup mu? Grupta en fazla kaç kişi olduğunu sor.", "Deneme dersi var mı, ücreti paketten düşülüyor mu?", "İptal ve telafi kuralı ne? Paket ne kadar sürede bitmeli?", "Hamilelik, ameliyat veya ağrı gibi bir durumun varsa en başta söyle."].map((x) => <li key={x} className="flex gap-3"><span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-vurgu" aria-hidden="true" /><span className="max-w-[65ch] leading-relaxed">{x}</span></li>)}</ul>
          <h2 className="baslik mt-10 text-3xl">İlk derste ne olur?</h2>
          <p className="mt-3 max-w-[68ch] text-[17px] leading-relaxed text-gri">Eğitmen genelde kısa bir görüşme yapar; hedefini, geçmiş sakatlıklarını ve spor alışkanlığını sorar. Ardından nefes, duruş ve birkaç temel hareket çalışılır. Rahat kıyafet, kaymaz çorap ve su yeterlidir. Ders sırasında ağrı hissedersen beklemeden söyle.</p>
          <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-gri">Ders türleri arasında kararsızsan <Link href="/blog/reformer-pilates-nedir" className="text-vurgu underline">reformer pilates yazısına</Link> veya <Link href={`/p-c/${ilS}`} className="text-vurgu underline">{il} rehberine</Link> bakabilirsin.</p>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-32">
          <div className="kart p-6"><h2 className="text-xl font-bold">İletişim</h2>
            <dl className="mt-3 space-y-3">{p.address && <div><dt className="text-sm text-gri">Adres</dt><dd>{p.address}</dd></div>}{p.phone && <div><dt className="text-sm text-gri">Telefon</dt><dd><a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`} className="font-semibold underline decoration-vurgu underline-offset-4">{p.phone}</a></dd></div>}{web && <div><dt className="text-sm text-gri">Web sitesi</dt><dd><a href={web} target="_blank" rel="noopener nofollow" className="break-all underline underline-offset-4">{web.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></dd></div>}</dl>
            <SohbetDugmesi akis="ders" bilgi={{ sehir: il, "Stüdyo": p.name }} className="btn mt-5 w-full">Ders bilgisi iste</SohbetDugmesi>
            <a href={harita} target="_blank" rel="noopener" className="btn-acik mt-2 w-full">Haritada aç</a></div>
          <div className="kart p-6"><h2 className="font-bold">Bu stüdyo senin mi?</h2><p className="mt-1 text-gri">Derslerini, fotoğraflarını ve saatlerini ekle.</p><Link href="/studyonu-ekle" className="mt-3 inline-block font-semibold text-vurgu underline underline-offset-4">Stüdyo bilgilerini tamamla</Link></div>
        </aside>
      </div>
      {!!diger?.length && <section><h2 className="baslik mb-5 text-3xl">{il} ilindeki diğer stüdyolar</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{diger.map((s) => <SalonKarti key={s.id} s={s} />)}</div></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}
