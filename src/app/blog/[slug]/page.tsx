import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Art from "@/components/urun/Art";
import Yol from "@/components/Yol";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { jsonld } from "@/components/urun/UrunSayfasi";
import { meta } from "@/lib/meta";
import { SITE, yaziUrunu, yol } from "@/lib/urunler";
import { KALKAN, KONULAR, baslikMetni, konuBul, sayfaBasligi, tumYazilar, yaziHazirla } from "@/lib/yazi";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type P = { params: { slug: string } };
async function getir(slug: string) {
  const { data } = await supabase.from("blog_posts").select("*").eq("slug", slug).single();
  return data ? { ...data, title: baslikMetni(slug, data.title), ozet: baslikMetni(slug, data.meta_description || data.excerpt || "") } : null;
}
const id = (s: string) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const y = await getir(params.slug);
  if (!y) return { title: "Yazı bulunamadı" };
  // Kısaltınca başka bir yazıyla aynı başlığa düşüyorsa uzun hali kalır.
  const kisa = sayfaBasligi(y.title).absolute, ayni = (await tumYazilar()).some((x) => x.slug !== y.slug && sayfaBasligi(x.title).absolute === kisa);
  const m = meta(ayni ? y.title : kisa, y.ozet, `/blog/${y.slug}`);
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: y.created_at, modifiedTime: y.updated_at || y.created_at, ...(y.image_url ? { images: [y.image_url] } : {}) } };
}
export default async function Page({ params }: P) {
  if (KALKAN[params.slug]) permanentRedirect(KALKAN[params.slug]);
  const [y, hepsi] = await Promise.all([getir(params.slug), tumYazilar()]);
  if (!y) notFound();
  const konu = KONULAR.find((k) => k.k === konuBul(y.slug))!;
  const basliklar: [string, string][] = [];
  const html = yaziHazirla(y.content || "", y.slug, hepsi.map((x) => x.slug)).replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_m: string, a: string, t: string) => {
    const d = t.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim(); let k = id(d) || "bolum"; while (basliklar.some((b) => b[0] === k)) k += "-2"; basliklar.push([k, d]);
    return `<h2 id="${k}"${a.replace(/\sid="[^"]*"/, "")}>${t}</h2>`;
  });
  const kelime = html.replace(/<[^>]+>/g, " ").split(/\s+/).length;
  const parca = new Set(y.slug.split("-").filter((x: string) => x.length > 3 && x !== "pilates"));
  const ilgili = hepsi.filter((x) => x.slug !== y.slug).map((x) => ({ x, p: x.slug.split("-").filter((s) => parca.has(s)).length * 2 + (konuBul(x.slug) === konu.k ? 1 : 0) })).sort((a, b) => b.p - a.p).slice(0, 6).map((r) => r.x);
  const urun = yaziUrunu(params.slug), gorsel = y.image_url && !/default-blog/.test(y.image_url) ? y.image_url : null;
  const ld = [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: y.title, description: y.ozet, ...(gorsel ? { image: gorsel } : {}), datePublished: y.created_at, dateModified: y.updated_at || y.created_at, author: { "@type": "Organization", name: "PilatesTopu", url: SITE }, publisher: { "@type": "Organization", name: "PilatesTopu", logo: { "@type": "ImageObject", url: SITE + "/images/logo.svg" } }, mainEntityOfPage: `${SITE}/blog/${y.slug}`, wordCount: kelime, inLanguage: "tr-TR" }];
  return (
    <div className="kap py-8 sm:py-12">
      <Yol y={[["Rehber", "/blog"], [konu.ad, `/blog/konu/${konu.k}/1`], [y.title, `/blog/${y.slug}`]]} />
      <header className="max-w-4xl"><h1 className="baslik text-4xl sm:text-5xl">{y.title}</h1>
        <p className="mt-4 text-gri">{new Date(y.updated_at || y.created_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}, {Math.max(1, Math.ceil(kelime / 200))} dakikalık okuma</p></header>
      {gorsel && <Image src={gorsel} alt={y.title} width={1024} height={680} priority className="mt-8 aspect-[2/1] w-full rounded-2xl object-cover" />}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          {basliklar.length > 3 && <details className="kart mb-8 p-5 lg:hidden"><summary className="cursor-pointer font-bold">Bu yazıda</summary><Icindekiler b={basliklar} /></details>}
          <div className="prose prose-lg max-w-[72ch] prose-headings:font-display prose-headings:text-murekkep prose-p:leading-relaxed prose-a:text-vurgu prose-li:leading-relaxed" dangerouslySetInnerHTML={{ __html: html }} />
          {konu.k === "saglik" || konu.k === "hamilelik" ? <p className="mt-8 rounded-2xl border border-cizgi bg-white p-5 text-gri">Bu yazı genel bilgi verir, muayenenin yerini tutmaz. Ağrın, tanın veya gebeliğin varsa başlamadan önce doktoruna danış.</p> : null}
          <div className="kart mt-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-lg font-bold">Şimdi sıra sende</p><p className="text-gri">Şehrinde ders veya sana uygun malzeme bulalım.</p></div><div className="flex flex-wrap gap-2"><SohbetDugmesi akis="ders">Ders bul</SohbetDugmesi><SohbetDugmesi akis="al" className="btn-acik">Ürün sor</SohbetDugmesi></div></div>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-32">
          {urun && <Link href={yol(urun)} className="kart block p-5 hover:border-murekkep"><Art tur={urun.art} className="h-24 w-full" /><strong className="mt-3 block text-lg">{urun.ad}</strong><span className="text-gri">Fiyat aralığı ve seçim rehberi</span></Link>}
          {basliklar.length > 3 && <nav aria-label="Bu yazıda" className="kart hidden max-h-[60vh] overflow-y-auto p-5 lg:block"><p className="font-bold">Bu yazıda</p><Icindekiler b={basliklar} /></nav>}
        </aside>
      </div>
      <section className="mt-16"><h2 className="baslik mb-5 text-3xl">Bunları da oku</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ilgili.map((x) => <Link key={x.slug} href={`/blog/${x.slug}`} prefetch={false} className="kart p-6 hover:border-murekkep"><h3 className="text-lg font-bold leading-snug">{x.title}</h3>{x.excerpt && <p className="mt-2 line-clamp-2 text-gri">{x.excerpt}</p>}</Link>)}</div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
    </div>
  );
}
const Icindekiler = ({ b }: { b: [string, string][] }) => <ul className="mt-2 space-y-1.5">{b.map(([k, t]) => <li key={k}><a href={`#${k}`} className="text-gri hover:text-vurgu">{t}</a></li>)}</ul>;
