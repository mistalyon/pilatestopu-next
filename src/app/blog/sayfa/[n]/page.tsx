import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import YaziListesi from "@/components/rehber/YaziListesi";
export const revalidate = 3600;
export const generateStaticParams = () => [];
export const generateMetadata = ({ params }: { params: { n: string } }): Metadata => ({ title: { absolute: `Pilates Rehberi, Sayfa ${params.n}` }, description: `Pilates rehberindeki yazılar, sayfa ${params.n}.`, alternates: { canonical: `https://www.pilatestopu.com/blog/sayfa/${params.n}` } });
export default function Page({ params }: { params: { n: string } }) { if (params.n === "1") permanentRedirect("/blog"); return <YaziListesi n={Number(params.n)} />; }
