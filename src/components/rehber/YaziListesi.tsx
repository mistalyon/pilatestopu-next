import Link from "next/link";
import { notFound } from "next/navigation";
import { Ara } from "@/components/layout/Header";
import { KONULAR, konuBul, tumYazilar } from "@/lib/yazi";
import { bulSlug, yol } from "@/lib/urunler";

export const SAYFA = 24;
export default async function YaziListesi({ konu, n }: { konu?: string; n: number }) {
  const hepsi = await tumYazilar();
  const k = konu ? KONULAR.find((x) => x.k === konu) : null;
  if (konu && !k) notFound();
  const liste = k ? hepsi.filter((y) => konuBul(y.slug) === k.k) : hepsi;
  const son = Math.max(1, Math.ceil(liste.length / SAYFA));
  if (!Number.isInteger(n) || n < 1 || (n > son && hepsi.length)) notFound();
  const adres = (i: number) => (k ? `/blog/konu/${k.k}/${i}` : i === 1 ? "/blog" : `/blog/sayfa/${i}`);
  const one = ["reformer-pilates-nedir", "pilates-topu-hareketleri-rehberi", "evde-mat-pilates-programi", "hamile-pilatesi-rehberi"].map((s) => hepsi.find((y) => y.slug === s)).filter(Boolean);
  const num = [...new Set([1, n - 1, n, n + 1, son])].filter((x) => x >= 1 && x <= son);
  return (
    <div className="kap py-8 sm:py-12">
      <h1 className="baslik text-4xl sm:text-6xl">{k ? k.ad : "Pilates rehberi"}</h1>
      <p className="mt-3 max-w-[60ch] text-lg text-gri">{k ? `Bu konuda ${liste.length} yazı var.` : "Hareketler, ekipman seçimi, sağlık durumuna göre pilates ve şehir rehberleri."}</p>
      <Ara className="mt-6 max-w-xl" />
      <nav aria-label="Konular" className="mt-6 flex flex-wrap gap-2">
        <Link href="/blog" className={`rounded-full border px-4 py-2 font-semibold ${!k ? "border-vurgu bg-vurgu text-white" : "border-cizgi bg-white hover:border-murekkep"}`}>Tümü</Link>
        {KONULAR.map((x) => <Link key={x.k} href={`/blog/konu/${x.k}/1`} aria-current={k?.k === x.k ? "page" : undefined} className={`rounded-full border px-4 py-2 font-semibold ${k?.k === x.k ? "border-vurgu bg-vurgu text-white" : "border-cizgi bg-white hover:border-murekkep"}`}>{x.ad}</Link>)}
      </nav>
      {!k && n === 1 && one.length > 0 && <section className="mt-10"><h2 className="baslik text-2xl">Buradan başla</h2><div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{one.map((y) => <Link key={y!.slug} href={`/blog/${y!.slug}`} className="rounded-2xl bg-murekkep p-5 text-lg font-bold leading-snug text-white hover:bg-black">{y!.title}</Link>)}</div></section>}
      {k?.k === "urunler" && <p className="mt-6">Ürün mü seçiyorsun? {["65-cm", "reformer-pilates-aleti", "pilates-mati"].map(bulSlug).map((u) => <Link key={u.slug} href={yol(u)} className="mr-4 font-semibold underline decoration-vurgu underline-offset-4">{u.ad}</Link>)}</p>}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {liste.slice((n - 1) * SAYFA, n * SAYFA).map((y) => (
          <Link key={y.slug} href={`/blog/${y.slug}`} prefetch={false} className="kart group flex flex-col p-6 hover:border-murekkep">
            <h2 className="text-lg font-bold leading-snug group-hover:text-vurgu">{y.title}</h2>
            {y.excerpt && <p className="mt-2 line-clamp-3 text-gri">{y.excerpt}</p>}
          </Link>))}
      </div>
      {son > 1 && <nav aria-label="Sayfalar" className="mt-10 flex flex-wrap items-center gap-2">
        {n > 1 && <Link href={adres(n - 1)} className="btn-acik">Önceki</Link>}
        {num.map((x, i) => <span key={x} className="flex items-center gap-2">{i > 0 && x - num[i - 1] > 1 && <span className="text-gri">…</span>}<Link href={adres(x)} aria-current={x === n ? "page" : undefined} className={`grid h-12 min-w-[48px] place-items-center rounded-xl border px-3 font-semibold ${x === n ? "border-murekkep bg-murekkep text-white" : "border-cizgi bg-white hover:border-murekkep"}`}>{x}</Link></span>)}
        {n < son && <Link href={adres(n + 1)} className="btn-acik">Sonraki</Link>}
      </nav>}
    </div>
  );
}
