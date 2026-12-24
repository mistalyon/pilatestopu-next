import type { Metadata } from "next";
import Yol from "@/components/Yol";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { jsonld } from "@/components/urun/UrunSayfasi";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Yardım: Ders, Ürün, İkinci El ve Stüdyo Kaydı", "PilatesTopu nasıl çalışır? Ders talebi, ürün fiyatları, ikinci el reformer satışı, stüdyo kaydı ve kişisel bilgiler hakkında cevaplar.", "/yardim");
const G: [string, [string, string][]][] = [
  ["Ders arayanlar", [
    ["Ders talebi bıraktığımda ne oluyor?", "Şehrine, ders türüne ve saatine uyan stüdyoları arıyoruz ve sonucu bıraktığın telefondan bildiriyoruz. Talep bırakmak seni hiçbir şeye bağlamaz."],
    ["Bu hizmet ücretli mi?", "Hayır. Site ve ders talebi, ders arayanlar için ücretsizdir. Ders ücretini doğrudan stüdyoya ödersin."],
    ["Şehrimde neden stüdyo görünmüyor?", "Yalnız bilgisi olan stüdyoları gösteriyoruz, boş yere sahte kayıt eklemiyoruz. Talep bırakırsan listede olmayan stüdyoları da ararız."],
    ["Listelenen stüdyoları siz mi öneriyorsunuz?", "Listede olmak tavsiye değildir. Deneme dersi alıp eğitmeni, grup sayısını ve kuralları kendin değerlendirmelisin."],
  ]],
  ["Ürün almak isteyenler", [
    ["Fiyatlar nereden geliyor?", "Sayfalardaki aralıklar, 2026 içinde Türkiye'deki internet mağazalarında gördüğümüz örneklerdir. Anlık fiyat değildir; alışveriş öncesinde satıcıdan teyit et."],
    ["Hangi pilates topunu almalıyım?", "Boyuna göre seç: 156-165 cm için 55 cm, 166-178 cm için 65 cm, 179-190 cm için 75 cm iyi bir başlangıçtır. Boya göre top bulma aracı ana sayfada."],
    ["Stüdyom için toplu alım yapabilir miyim?", "Evet. Canlı destekte stüdyo için toptan seçeneğini kullan, adet ve şehir bilgisini bırak. Teklif için seni ararız."],
  ]],
  ["Ekipman satanlar", [
    ["Reformerimi nasıl satarım?", "İkinci el sayfasından veya canlı destekten alet türünü, yaşını, durumunu, şehrini ve istediğin fiyatı bırak. Uygun alıcı olduğunda seni ararız."],
    ["İlan ücreti var mı?", "Hayır, talep bırakmak ücretsizdir. Satışın gerçekleşeceğine dair garanti vermiyoruz."],
    ["Ödemeyi güvenle nasıl almalıyım?", "Ürünü görmeden kapora gönderme, para hesabına geçmeden aleti teslim etme. Seri numarası ve durumunu yazan kısa bir teslim belgesi hazırla."],
  ]],
  ["Stüdyo ve eğitmenler", [
    ["Stüdyomu nasıl eklerim?", "Stüdyonu ekle sayfasındaki 6 adımı doldur. Seni arayıp bilgileri doğruladıktan sonra sayfan yayına girer. Kayıt ücretsizdir."],
    ["Bilgilerim yanlış, nasıl düzeltirim?", "Canlı destekten stüdyo adını ve doğru bilgiyi yaz. Yetkili olduğunu doğrulayıp güncelleriz."],
    ["Stüdyomun kaldırılmasını istiyorum.", "info@pilatestopu.com adresine stüdyo adıyla yazman yeterli."],
  ]],
  ["Hesap ve kişisel bilgiler", [
    ["Üye olmam gerekiyor mu?", "Hayır. Siteyi üye olmadan kullanabilirsin."],
    ["Telefonum kimlerle paylaşılıyor?", "Talebini karşılayabilmek için gerektiğinde ilgili stüdyo veya alıcı ile paylaşılır. Bilgilerinin silinmesini istediğinde info@pilatestopu.com adresine yaz."],
  ]],
];
export default function Page() {
  return (
    <div className="kap py-8 sm:py-12">
      <Yol y={[["Yardım", "/yardim"]]} /><h1 className="baslik text-4xl sm:text-6xl">Nasıl yardımcı olalım?</h1>
      <p className="mt-4 max-w-[60ch] text-lg text-gri">Sorunu aşağıda bulamazsan canlı desteğe yaz.</p><SohbetDugmesi className="btn mt-5">Canlı desteğe sor</SohbetDugmesi>
      <div className="mt-12 space-y-12">{G.map(([b, l]) => <section key={b} className="grid gap-4 border-t border-cizgi pt-8 lg:grid-cols-[280px_1fr]"><h2 className="baslik text-2xl">{b}</h2><div className="space-y-6">{l.map(([s, c]) => <div key={s}><h3 className="text-lg font-bold">{s}</h3><p className="mt-1 max-w-[68ch] leading-relaxed text-gri">{c}</p></div>)}</div></section>)}</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld([{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: G.flatMap(([, l]) => l).map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) }])} />
    </div>
  );
}
