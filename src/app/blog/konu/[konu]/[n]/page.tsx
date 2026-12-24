import type { Metadata } from "next";
import YaziListesi from "@/components/rehber/YaziListesi";
import { KONULAR } from "@/lib/yazi";
export const revalidate = 3600;
export const generateStaticParams = () => [];
type P = { params: { konu: string; n: string } };
export function generateMetadata({ params }: P): Metadata {
  const ad = KONULAR.find((k) => k.k === params.konu)?.ad || "Rehber", s = params.n === "1" ? "" : `, sayfa ${params.n}`;
  return { title: { absolute: `${ad}: Pilates Yazıları${s} | PilatesTopu` }, description: `${ad} konusundaki pilates yazıları${s}. Kısa anlatım, uygulama adımları ve dikkat edilecekler.`, alternates: { canonical: `https://www.pilatestopu.com/blog/konu/${params.konu}/${params.n}` } };
}
export default function Page({ params }: P) { return <YaziListesi konu={params.konu} n={Number(params.n)} />; }
