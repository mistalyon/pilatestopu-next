import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UrunSayfasi from "@/components/urun/UrunSayfasi";
import { SITE, URUNLER, bul, yol } from "@/lib/urunler";

export const dynamicParams = false;
export const generateStaticParams = () => URUNLER.filter((u) => u.grup === "top").map((u) => ({ tur: u.slug }));

export function generateMetadata({ params }: { params: { tur: string } }): Metadata {
  const u = bul("top", params.tur);
  if (!u) return {};
  const url = SITE + yol(u);
  return { title: { absolute: u.title }, description: u.desc, alternates: { canonical: url }, openGraph: { title: u.title, description: u.desc, url, type: "article", locale: "tr_TR", siteName: "PilatesTopu" } };
}

export default function Page({ params }: { params: { tur: string } }) {
  const u = bul("top", params.tur);
  if (!u) notFound();
  return <UrunSayfasi u={u} />;
}
