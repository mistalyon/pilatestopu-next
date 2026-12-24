import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import YerSayfasi from "@/components/sehir/YerSayfasi";
import { sayisiz } from "@/lib/utils";
import { sadelestir } from "@/lib/iller";
import { meta } from "@/lib/meta";
import { duzMetin, harfDuzelt, metniHtmlYap, sayfaBasligi, tumYazilar, yaziHazirla } from "@/lib/yazi";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type P = { params: { city: string; neighborhood: string } };
async function semt({ params }: P) {
  const { data } = await supabase.from("neighborhoods").select("*, cities(*)").eq("slug", params.neighborhood);
  return (data || []).find((n: any) => n.cities?.slug === params.city) || null;
}
export async function generateMetadata(p: P): Promise<Metadata> {
  const n = await semt(p);
  if (!n) return { title: "Bulunamadı" };
  const t = sayfaBasligi(harfDuzelt(sayisiz(n.meta_title) || "") || `${n.name} Pilates Stüdyoları ve Reformer Dersleri`).absolute;
  return meta(t, harfDuzelt(sayisiz(n.meta_description) || "") || `${n.name}, ${n.cities.name} pilates ve reformer dersleri. Ders türünü ve uygun saatini yaz, bölgendeki stüdyoları senin için arayalım.`, `/p-c/${n.cities.slug}/${n.slug}`);
}
export default async function Page(p: P) {
  const n = await semt(p);
  if (!n) notFound();
  const c = n.cities;
  const [{ data: salonlar }, { data: semtler }, yazilar] = await Promise.all([
    supabase.from("places").select("id, name, slug, address, phone").eq("city_id", c.id),
    supabase.from("neighborhoods").select("name, slug").eq("city_id", c.id).neq("slug", n.slug).order("name"),
    tumYazilar(),
  ]);
  // Bütün şehrin stüdyolarını bu semtteymiş gibi göstermeyiz: adresinde semt geçenler ayrılır.
  const burada = (s: any) => sadelestir(s.address || "").includes(sadelestir(n.name));
  return <YerSayfasi ad={n.name} il={{ ad: c.name, slug: c.slug }} yol={`/p-c/${c.slug}/${n.slug}`} aciklama={n.description && duzMetin(harfDuzelt(sayisiz(n.description) || ""))}
    salonlar={(salonlar || []).filter(burada)} ilSalonlari={(salonlar || []).filter((s) => !burada(s))} yerler={(semtler || []).map((x) => ({ ad: x.name, h: `/p-c/${c.slug}/${x.slug}` }))} yerBaslik={`${c.name} ilinde yakın semtler`}
    icerik={n.content && yaziHazirla(metniHtmlYap(sayisiz(n.content) || "", yazilar.map((y) => y.slug)), `p-c-${n.slug}`, yazilar.map((y) => y.slug))} yazilar={yazilar.filter((y) => y.slug.split("-").includes(c.slug)).slice(0, 4)} />;
}
