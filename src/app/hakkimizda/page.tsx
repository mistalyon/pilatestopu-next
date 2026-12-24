import type { Metadata } from "next";
import Link from "next/link";
import Yol from "@/components/Yol";
import { jsonld } from "@/components/urun/UrunSayfasi";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/urunler";

export const metadata: Metadata = meta("Hakkımızda: PilatesTopu Ne Yapar?", "PilatesTopu; ders arayanları stüdyolarla, ekipman alanları satanlarla buluşturan ve doğru ürünü seçmeyi kolaylaştıran pilates sitesidir.", "/hakkimizda");
const B: [string, string[]][] = [
  ["Ne yapıyoruz?", ["Pilatesle ilgili dört işi tek yerde topluyoruz: ders ve stüdyo bulmak, yeni ürün seçmek, ikinci el ekipman alıp satmak ve doğru bilgiye ulaşmak.", "Ders arayan biri şehrini ve ders türünü yazar, uygun stüdyoları onun yerine ararız. Stüdyo sahibi kendi sayfasını açar. Reformerini satan kişi aletinin bilgisini bırakır, alıcı olduğunda haber veririz."]],
  ["Fiyatları nasıl yazıyoruz?", ["Ürün sayfalarındaki tutarlar tek bir mağazanın fiyatı değildir. 2026 içinde Türkiye'deki internet mağazalarında gördüğümüz örneklerin aralığıdır ve tarihini yazarız.", "Marka adı vermiyoruz. Bunun yerine hangi ölçüye, malzemeye ve özelliğe bakman gerektiğini anlatıyoruz; bu bilgi hangi mağazaya gidersen git işine yarar."]],
  ["Stüdyo bilgileri nereden geliyor?", ["Stüdyo sayfaları işletmenin verdiği veya herkese açık bilgilerden oluşur. Yeni başvuruları telefonla doğrulamadan yayınlamayız.", "Bir şehirde kaydımız yoksa bunu açıkça yazarız. Olmayan stüdyo, puan veya yorum eklemeyiz."]],
  ["Sağlık konularındaki sınırımız", ["Rehber yazıları genel bilgi verir. Teşhis koymaz, tedavi önermez. Bel fıtığı, ameliyat, gebelik veya kronik hastalık varsa önce doktoruna veya fizyoterapistine danışmalısın."]],
  ["Nasıl gelir elde ediyoruz?", ["Ders arayanlardan ve stüdyo kaydından ücret almıyoruz. Toplu ürün siparişlerinde veya ekipman satışında bir hizmet bedeli olursa bunu işlem öncesinde söyleriz."]],
  ["Hatamızı görürsen", ["Yanlış bir ölçü, eski bir telefon veya kapanmış bir stüdyo gördüysen canlı destekten yaz. Kontrol edip düzeltiriz."]],
];
export default function Page() {
  return (
    <div className="kap py-8 sm:py-12">
      <Yol y={[["Hakkımızda", "/hakkimizda"]]} /><h1 className="baslik max-w-4xl text-4xl sm:text-6xl">Pilatese başlamayı ve devam etmeyi kolaylaştırıyoruz</h1>
      <div className="mt-12 space-y-10">{B.map(([b, p]) => <section key={b} className="grid gap-3 border-t border-cizgi pt-8 lg:grid-cols-[320px_1fr]"><h2 className="baslik text-2xl">{b}</h2><div className="max-w-[68ch] space-y-4 text-[17px] leading-relaxed text-gri">{p.map((x) => <p key={x}>{x}</p>)}</div></section>)}</div>
      <div className="mt-12 flex flex-wrap gap-3"><Link href="/p-c" className="btn">Şehrinde ders bul</Link><Link href="/studyonu-ekle" className="btn-acik">Stüdyonu ekle</Link><Link href="/iletisim" className="btn-acik">Bize yaz</Link></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld([{ "@context": "https://schema.org", "@type": "AboutPage", name: "PilatesTopu hakkında", url: SITE + "/hakkimizda", mainEntity: { "@type": "Organization", name: "PilatesTopu", url: SITE, areaServed: "TR" } }])} />
    </div>
  );
}
