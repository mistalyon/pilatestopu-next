import { Suspense } from "react";
import Link from "next/link";
import Art from "./Art";
import BoyBul from "./BoyBul";
import TalepFormu from "./TalepFormu";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { ICERIK, type Bolum } from "@/lib/icerik";
import { EK } from "@/lib/icerik2";
import { SITE, GUNCELLEME, BOYLAR, Urun, aralik, bulSlug, enAz, tl, yol } from "@/lib/urunler";

export const jsonld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });
const tarih = new Date(GUNCELLEME).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function Sss({ sss }: { sss: [string, string][] }) {
  return (
    <section>
      <h2 className="baslik text-3xl">Sık sorulanlar</h2>
      <div className="mt-4 divide-y divide-cizgi border-y border-cizgi">
        {sss.map(([s, c]) => (
          <details key={s} className="group py-4" open>
            <summary className="cursor-pointer list-none text-lg font-semibold">{s}</summary>
            <p className="mt-2 max-w-[70ch] text-gri">{c}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Kartlar({ urunler }: { urunler: Urun[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {urunler.map((u) => {
        const en = enAz(u);
        return (
          <Link key={u.slug} href={yol(u)} className="kart group flex flex-col p-4 hover:border-murekkep">
            <Art tur={u.art} cap={u.cap} className="mx-auto h-24 w-full" />
            <span className="mt-3 font-semibold leading-snug group-hover:text-vurgu">{u.ad}</span>
            <span className="mt-1 text-sm text-gri">{en ? `${tl(en)} ve üzeri` : u.ozet[0][1]}</span>
          </Link>
        );
      })}
    </div>
  );
}

export function BoyTablosu() {
  return (
    <div className="kart overflow-hidden">
      <table className="tablo">
        <caption className="sr-only">Boya göre pilates topu ölçüsü</caption>
        <thead><tr><th scope="col">Boyun</th><th scope="col">Top çapı</th></tr></thead>
        <tbody>{BOYLAR.map((b) => <tr key={b.cap}><td>{b.metin}</td><td><Link href={`/pilates-topu/${b.cap}-cm`} className="font-semibold underline decoration-vurgu underline-offset-4">{b.cap} cm</Link></td></tr>)}</tbody>
      </table>
    </div>
  );
}

const kimlik = (s: string) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Icerik({ b }: { b: Bolum }) {
  return (
    <section id={kimlik(b.b)}>
      <h2 className="baslik text-2xl sm:text-3xl">{b.b}</h2>
      {b.m?.map((p) => <p key={p} className="mt-3 max-w-[70ch] text-[17px] leading-relaxed text-gri">{p}</p>)}
      {b.adim && <ol className="mt-5 space-y-3">{b.adim.map((x, i) => <li key={x} className="flex gap-4"><span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-murekkep text-sm font-bold text-white" aria-hidden="true">{i + 1}</span><span className="max-w-[65ch] pt-0.5 leading-relaxed">{x}</span></li>)}</ol>}
      {b.l && <ul className="mt-4 space-y-2.5">{b.l.map((x) => <li key={x} className="flex gap-3"><span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-vurgu" aria-hidden="true" /><span className="max-w-[68ch] leading-relaxed">{x}</span></li>)}</ul>}
      {b.t && <div className="kart mt-5 overflow-x-auto"><table className="tablo"><caption className="sr-only">{b.b}</caption>
        <thead><tr>{b.t.k.map((k, i) => <th key={i} scope="col">{k}</th>)}</tr></thead>
        <tbody>{b.t.s.map((r) => <tr key={r[0]}>{r.map((h, i) => i ? <td key={i} className="min-w-[8.5rem] text-gri">{h}</td> : <th key={i} scope="row" className="!text-base !text-murekkep">{h}</th>)}</tr>)}</tbody></table></div>}
    </section>
  );
}

export default function UrunSayfasi({ u }: { u: Urun }) {
  const ust = u.grup === "top" ? { ad: "Pilates topu", href: "/pilates-topu" } : { ad: "Pilates ürünleri", href: "/urunler" };
  const url = SITE + yol(u);
  const bolumler = [...(ICERIK[u.slug] || []), ...(EK[u.slug] || [])];
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: u.h1, description: u.desc, inLanguage: "tr-TR", mainEntityOfPage: url, dateModified: GUNCELLEME, author: { "@type": "Organization", name: "PilatesTopu", url: SITE }, publisher: { "@type": "Organization", name: "PilatesTopu", url: SITE } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Ana sayfa", SITE], [ust.ad, SITE + ust.href], [u.ad, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: u.sss.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ];
  return (
    <div className="kap py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld(ld)} />
      <nav aria-label="Konum" className="text-sm text-gri">
        <Link href="/" className="hover:text-murekkep">Ana sayfa</Link> / <Link href={ust.href} className="hover:text-murekkep">{ust.ad}</Link>
      </nav>

      <div className="kart mt-4 grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_260px]">
        <div>
          <h1 className="baslik text-4xl sm:text-5xl">{u.h1}</h1>
          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed">{u.cevap}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <SohbetDugmesi akis={u.slug === "ikinci-el-reformer" ? undefined : "al"} bilgi={{ urun: u.ad }}>{u.slug === "ikinci-el-reformer" ? "Alım satım için yaz" : "Bana uygununu bul"}</SohbetDugmesi>
            {u.fiyat && <a href="#fiyat" className="btn-acik">Fiyatlara bak</a>}
          </div>
        </div>
        <Art tur={u.art} cap={u.cap} className="mx-auto w-full max-w-[260px]" />
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {u.ozet.map(([k, v]) => <div key={k} className="kart px-5 py-4"><dt className="text-sm text-gri">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>)}
      </dl>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-12">
          {bolumler.length > 2 && (
            <nav aria-label="Sayfa içeriği" className="kart p-5"><p className="font-bold">Bu sayfada</p>
              <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">{bolumler.map((b) => <li key={b.b}><a href={`#${kimlik(b.b)}`} className="text-gri underline decoration-cizgi underline-offset-4 hover:text-vurgu">{b.b}</a></li>)}</ul></nav>
          )}
          {(u.fiyat || u.fiyatNot) && (
            <section id="fiyat">
              <h2 className="baslik text-3xl">{u.ad} fiyatları</h2>
              {u.fiyat && (
                <>
                  <div className="kart mt-4 overflow-x-auto">
                    <table className="tablo">
                      <caption className="sr-only">{u.ad} fiyat aralıkları</caption>
                      <thead><tr><th scope="col">Tür</th><th scope="col">Gördüğümüz aralık</th></tr></thead>
                      <tbody>{u.fiyat.map((f) => <tr key={f.urun}><td>{f.urun}</td><td className="font-semibold">{aralik(f)}</td></tr>)}</tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-sm text-gri">{tarih} tarihinde güncellendi. 2026 içinde Türkiye'deki internet mağazalarında gördüğümüz örneklerdir ve değişebilir. Tek bir satıcının fiyatı değildir.</p>
                </>
              )}
              {u.fiyatNot && <p className="mt-3 max-w-[70ch] text-gri">{u.fiyatNot}</p>}
            </section>
          )}
          <section>
            <h2 className="baslik text-3xl">Alırken nelere bakmalı?</h2>
            <div className="mt-4 space-y-6">
              {u.secim.map(([b, m]) => <div key={b}><h3 className="text-lg font-semibold">{b}</h3><p className="mt-1 max-w-[70ch] leading-relaxed text-gri">{m}</p></div>)}
            </div>
          </section>
          {bolumler.map((b) => <Icerik key={b.b} b={b} />)}
          <div className="kart flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-lg font-bold">Hâlâ kararsız mısın?</p><p className="text-gri">Birkaç soruyla sana uygun olanı birlikte bulalım.</p></div><SohbetDugmesi akis="al" bilgi={{ urun: u.ad }} className="btn whitespace-nowrap">Sohbette sor</SohbetDugmesi></div>
          {u.cap && u.cap >= 55 && <section><h2 className="baslik mb-4 text-3xl">Boya göre ölçü tablosu</h2><BoyTablosu /></section>}
          <Sss sss={u.sss} />
        </div>
        <aside className="space-y-6">
          <Suspense><TalepFormu urun={u.ad} ilk={u.slug === "ikinci-el-reformer" ? 1 : 0} /></Suspense>
          {u.cap && u.cap >= 55 && <Suspense><BoyBul /></Suspense>}
          {u.yazi && (
            <div className="kart p-6">
              <h2 className="baslik text-xl">Rehberde oku</h2>
              <ul className="mt-3 space-y-2">{u.yazi.map(([s, b]) => <li key={s}><Link href={`/blog/${s}`} className="underline decoration-cizgi underline-offset-4 hover:decoration-vurgu">{b}</Link></li>)}</ul>
            </div>
          )}
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="baslik mb-4 text-3xl">Bunlara da bak</h2>
        <Kartlar urunler={u.ilgili.map(bulSlug)} />
      </section>
    </div>
  );
}
