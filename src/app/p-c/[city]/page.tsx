import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import YerSayfasi from "@/components/sehir/YerSayfasi";
import { sayisiz } from "@/lib/utils";
import { meta } from "@/lib/meta";
import { duzMetin, harfDuzelt, metniHtmlYap, sayfaBasligi, tumYazilar, yaziHazirla } from "@/lib/yazi";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type P = { params: { city: string } };
const il = async (slug: string) => (await supabase.from("cities").select("*").eq("slug", slug).single()).data;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = await il(params.city);
  if (!c) return { title: "Bulunamadı" };
  const t = sayfaBasligi(harfDuzelt(sayisiz(c.meta_title) || "") || `${c.name} Pilates Stüdyoları ve Reformer Dersleri`).absolute;
  return meta(t, harfDuzelt(sayisiz(c.meta_description) || "") || `${c.name} pilates stüdyoları, reformer ve mat pilates dersleri. Stüdyoları incele, ders türünü yaz, senin için soralım.`, `/p-c/${c.slug}`);
}
export default async function Page({ params }: P) {
  const c = await il(params.city);
  if (!c) notFound();
  const [{ data: salonlar }, { data: semtler }, { data: iller }, yazilar] = await Promise.all([
    supabase.from("places").select("id, name, slug, address, phone").eq("city_id", c.id),
    supabase.from("neighborhoods").select("name, slug").eq("city_id", c.id).order("name"),
    supabase.from("cities").select("name, slug").order("studio_count", { ascending: false }).limit(16),
    tumYazilar(),
  ]);
  const s = c.slug as string;
  return <YerSayfasi ad={c.name} il={{ ad: c.name, slug: s }} yol={`/p-c/${s}`} aciklama={c.description && duzMetin(harfDuzelt(sayisiz(c.description) || ""))} salonlar={salonlar || []}
    yerler={(semtler || []).map((n) => ({ ad: n.name, h: `/p-c/${s}/${n.slug}` }))} yerBaslik={`${c.name} ilçe ve semtleri`}
    diger={(iller || []).filter((x) => x.slug !== s).slice(0, 14).map((x) => ({ ad: x.name, h: `/p-c/${x.slug}` }))}
    icerik={c.content && yaziHazirla(metniHtmlYap(sayisiz(c.content) || "", yazilar.map((y) => y.slug)), `p-c-${s}`, yazilar.map((y) => y.slug))} yazilar={yazilar.filter((y) => y.slug.split("-").includes(s)).slice(0, 6)} />;
}
