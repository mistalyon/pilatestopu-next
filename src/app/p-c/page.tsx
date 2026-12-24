import type { Metadata } from "next";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Yol from "@/components/Yol";
import { SalonKarti, type Salon } from "@/components/sehir/YerSayfasi";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { Sss, jsonld } from "@/components/urun/UrunSayfasi";
import { ILLER, ilSlug } from "@/lib/iller";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/urunler";

export const revalidate = 3600;
export const metadata: Metadata = meta("Pilates Stüdyoları: Şehir Şehir Pilates Dersleri", "81 ilde pilates stüdyosu ve ders ara. Şehrini seç, stüdyoları incele ya da ders türünü yaz, senin için uygun stüdyoyu arayalım.", "/p-c");

const regions: Record<string, string[]> = {
  "Marmara": ["istanbul", "bursa", "kocaeli", "balikesir", "tekirdag", "sakarya", "edirne", "kirklareli", "canakkale", "yalova", "bilecik"],
  "İç Anadolu": ["ankara", "konya", "eskisehir", "kayseri", "sivas", "kirsehir", "nevsehir", "nigde", "aksaray", "yozgat", "karaman", "kirikkale", "cankiri"],
  "Ege": ["izmir", "manisa", "denizli", "aydin", "mugla", "afyonkarahisar", "kutahya", "usak"],
  "Akdeniz": ["antalya", "mersin", "adana", "hatay", "kahramanmaras", "osmaniye", "isparta", "burdur"],
  "Karadeniz": ["trabzon", "samsun", "ordu", "giresun", "rize", "artvin", "zonguldak", "kastamonu", "sinop", "amasya", "tokat", "corum", "bolu", "duzce", "bartin", "karabuk", "gumushane", "bayburt"],
  "Doğu Anadolu": ["erzurum", "van", "malatya", "elazig", "erzincan", "agri", "kars", "igdir", "mus", "bitlis", "hakkari", "tunceli", "bingol", "ardahan"],
  "Güneydoğu Anadolu": ["gaziantep", "sanliurfa", "diyarbakir", "mardin", "batman", "siirt", "sirnak", "adiyaman", "kilis"],
};
const AD = Object.fromEntries(ILLER.map((x) => [ilSlug(x), x]));
const sss: [string, string][] = [
  ["Yakınımdaki pilates stüdyosunu nasıl bulurum?", "Önce şehrini, varsa ilçeni seç. Listede sana uygun stüdyo yoksa ders talebi bırak; ders türün ve saatine uyan stüdyoları senin yerine arayalım."],
  ["Reformer mı mat pilates mi seçmeliyim?", "Yönlendirmeyle ve ayarlanabilir dirençle çalışmak istiyorsan reformer, temel tekniği öğrenip evde devam etmek istiyorsan mat pilates daha uygundur. İkisini birlikte yapan çok kişi var."],
  ["Bir derse kaç kişi girmeli?", "Reformer dersinde küçük grup, eğitmenin duruşunu düzeltebilmesi için önemlidir. Kayıttan önce en fazla kaç kişi alındığını sor."],
  ["Bel ağrım var, hangi derse gitmeliyim?", "Önce doktoruna danış. Ardından fizyoterapist eşliğinde klinik pilates veya birebir ders daha güvenli bir başlangıçtır."],
  ["Stüdyoların listede olması tavsiye anlamına mı gelir?", "Hayır. Kayıtlı stüdyoların iletişim bilgilerini gösteriyoruz. Deneme dersi alıp eğitmeni kendin değerlendirmeni öneririz."],
];

export default async function Page() {
  const { data } = await supabase.from("places").select("id, name, slug, address, phone").limit(12);
  const salonlar = (data || []) as Salon[];
  return (
    <div className="kap space-y-16 py-8 sm:py-12">
      <section><Yol y={[["Stüdyolar", "/p-c"]]} />
        <h1 className="baslik text-4xl sm:text-6xl">Şehrinde pilates dersi bul</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-gri">Şehrini seç, stüdyoları incele. Aramakla uğraşmak istemiyorsan ders türünü ve uygun saatini yaz, senin yerine biz soralım.</p>
        <div className="mt-6 flex flex-wrap gap-3"><SohbetDugmesi akis="ders">Bana ders bul</SohbetDugmesi><Link href="/studyonu-ekle" className="btn-acik">Stüdyonu ekle</Link></div></section>
      {salonlar.length > 0 && <section><h2 className="baslik mb-5 text-3xl">Kayıtlı stüdyolar</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{salonlar.map((s) => <SalonKarti key={s.id} s={s} />)}</div></section>}
      <section><h2 className="baslik mb-6 text-3xl">Bölge bölge şehirler</h2><div className="grid gap-4 md:grid-cols-2">{Object.entries(regions).map(([b, l]) => <div key={b} className="kart p-6"><h3 className="text-xl font-bold">{b}</h3><ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">{l.map((x) => <li key={x}><Link href={`/p-c/${x}`} prefetch={false} className="inline-block py-1 underline decoration-cizgi underline-offset-4 hover:text-vurgu">{AD[x] || x}</Link></li>)}</ul></div>)}</div></section>
      <section className="grid gap-6 md:grid-cols-3">{[["Hedefini belirle", "Duruş, güçlenme, ağrı sonrası dönüş veya hamilelik. Hedefin ders türünü belirler."], ["İki yerde deneme al", "Eğitmenin seni nasıl düzelttiğini, grubun kalabalığını ve ortamı ancak derste görürsün."], ["Kuralları yazılı iste", "Paket süresi, iptal, telafi ve dondurma koşullarını ödeme yapmadan önce mesajla al."]].map(([b, m]) => <div key={b}><h2 className="baslik text-2xl">{b}</h2><p className="mt-2 leading-relaxed text-gri">{m}</p></div>)}</section>
      <section><h2 className="baslik text-3xl">Şehir şehir dersler neden farklı?</h2><div className="mt-4 max-w-[70ch] space-y-4 text-[17px] leading-relaxed text-gri"><p>Büyükşehirlerde reformer dersi veren çok sayıda küçük stüdyo bulunur ve seçim çoğunlukla ulaşım süresine göre yapılır. Daha küçük şehirlerde ise pilates dersleri spor salonlarının veya fizyoterapi kliniklerinin içinde açılır. Bu yüzden yalnız tabelasında pilates yazan yerlere bakmak seçenekleri daraltır.</p><p>Şehrinde uygun grup yoksa üç seçenek var: hafta sonu yoğun ders almak, eğitmenle online çalışmak veya birkaç birebir dersle tekniği öğrenip evde mat ve top ile devam etmek. <Link href="/urunler" className="text-vurgu underline">Evde kullanılan malzemelere</Link> bakabilirsin.</p></div></section>
      <Sss sss={sss} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld([{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Pilates stüdyoları", url: SITE + "/p-c", inLanguage: "tr" }, { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sss.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) }])} />
    </div>
  );
}
