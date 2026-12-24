import type { Metadata } from "next";
import Link from "next/link";
import Form from "./Form";
import Yol from "@/components/Yol";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { jsonld } from "@/components/urun/UrunSayfasi";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/urunler";

export const metadata: Metadata = meta("İletişim: PilatesTopu'na Ulaş", "Ders, ürün, ikinci el ekipman veya stüdyo kaydı için PilatesTopu'na canlı destek, telefon veya e-posta ile ulaş.", "/iletisim");
export default function Page() {
  return (
    <div className="kap space-y-14 py-8 sm:py-12">
      <div><Yol y={[["İletişim", "/iletisim"]]} /><h1 className="baslik text-4xl sm:text-6xl">Bize ulaş</h1><p className="mt-4 max-w-[60ch] text-lg text-gri">En hızlı yol canlı destek. Asistan hemen cevaplar, gerekirse seni ekibe aktarır.</p></div>
      <div className="grid items-start gap-8 lg:grid-cols-[380px_1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl bg-murekkep p-6 text-white"><h2 className="baslik text-2xl">Canlı destek</h2><p className="mt-2 text-white/80">Ürün, fiyat, ders ve stüdyo kaydı sorularını yaz.</p><SohbetDugmesi className="btn mt-4 w-full">Sohbeti aç</SohbetDugmesi></div>
          <div className="kart p-6"><dl className="space-y-4"><div><dt className="text-sm text-gri">Telefon</dt><dd><a href="tel:+905446732202" className="text-lg font-semibold hover:text-vurgu">+90 544 673 22 02</a></dd></div><div><dt className="text-sm text-gri">E-posta</dt><dd><a href="mailto:info@pilatestopu.com" className="text-lg font-semibold hover:text-vurgu">info@pilatestopu.com</a></dd></div></dl></div>
        </div>
        <Form />
      </div>
      <section><h2 className="baslik text-3xl">Konuna göre en kısa yol</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{[
        ["Ders arıyorum", "Şehrini, ders türünü ve uygun saatlerini yaz. Bütçen veya sağlık durumun varsa ekle, daha doğru stüdyoyu ararız.", "/p-c", "Şehrini seç"],
        ["Ürün almak istiyorum", "Boyunu, ne için kullanacağını ve bütçeni yazman yeterli. Hangi ölçünün uygun olduğunu sayfalardan da görebilirsin.", "/urunler", "Ürünlere bak"],
        ["Reformer satıyorum", "Alet türü, yaşı, durumu, şehir ve istediğin fiyatı hazırla. Fotoğraf varsa görüşmede isteyeceğiz.", "/urunler/ikinci-el-reformer", "İkinci el sayfası"],
        ["Stüdyomu eklemek istiyorum", "6 kısa adımda ders, konum ve olanaklarını gir. Yarım bırakırsan kaldığın yerden devam edersin.", "/studyonu-ekle", "Kayda başla"],
      ].map(([b, m, h, l]) => <div key={b} className="kart p-6"><h3 className="text-xl font-bold">{b}</h3><p className="mt-2 leading-relaxed text-gri">{m}</p><Link href={h} className="mt-4 inline-block font-semibold text-vurgu underline underline-offset-4">{l}</Link></div>)}</div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld([{ "@context": "https://schema.org", "@type": "ContactPage", name: "İletişim", url: SITE + "/iletisim", mainEntity: { "@type": "Organization", name: "PilatesTopu", url: SITE, telephone: "+90-544-673-22-02", email: "info@pilatestopu.com" } }])} />
    </div>
  );
}
