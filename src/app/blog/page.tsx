import type { Metadata } from "next";
import YaziListesi from "@/components/rehber/YaziListesi";
export const revalidate = 3600;
const title = "Pilates Rehberi: Hareketler, Ekipman ve Programlar";
const description = "Pilates hareketleri, ekipman seçimi, hamilelik, sağlık durumuna göre pilates ve şehir rehberleri. Konuya göre düzenlenmiş yazılar.";
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: "https://www.pilatestopu.com/blog" }, openGraph: { title, description, url: "https://www.pilatestopu.com/blog", type: "website", siteName: "PilatesTopu", locale: "tr_TR" } };
export default function Page() { return <YaziListesi n={1} />; }
