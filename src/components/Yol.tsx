import Link from "next/link";
import { SITE } from "@/lib/urunler";
import { jsonld } from "@/components/urun/UrunSayfasi";

/** Sayfa yolu; son öğe bulunduğun sayfadır. */
export default function Yol({ y }: { y: [string, string][] }) {
  const t: [string, string][] = [["Ana sayfa", "/"], ...y];
  return (
    <nav aria-label="Sayfa yolu" className="mb-5 text-sm text-gri">
      <ol className="flex flex-wrap gap-x-2 gap-y-1">{t.map(([a, h], i) => <li key={h} className="flex gap-2">{i > 0 && <span aria-hidden="true">/</span>}{i < t.length - 1 ? <Link href={h} className="hover:text-vurgu">{a}</Link> : <span aria-current="page" className="text-murekkep">{a}</span>}</li>)}</ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld([{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: t.map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + (h === "/" ? "" : h) })) }])} />
    </nav>
  );
}
