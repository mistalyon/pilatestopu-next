import type { Metadata } from "next";
import { Suspense } from "react";
import Kayit from "./Kayit";
import SohbetDugmesi from "@/components/sohbet/SohbetDugmesi";
import { Sss, jsonld } from "@/components/urun/UrunSayfasi";
import { SITE } from "@/lib/urunler";

const title = "Pilates Stüdyonu Ekle: Ücretsiz Stüdyo Kaydı";
const description = "Pilates stüdyonu veya derslerini şehrinde arayanlara göster. 6 kısa adımda ücretsiz kayıt, kendi stüdyo sayfan ve ders talepleri.";
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: SITE + "/studyonu-ekle" }, openGraph: { title, description, url: SITE + "/studyonu-ekle", type: "website", locale: "tr_TR", siteName: "PilatesTopu" } };

const sss: [string, string][] = [
  ["Stüdyo kaydı ücretli mi?", "Hayır, kayıt ve temel stüdyo sayfası ücretsizdir. İleride ücretli bir seçenek açılırsa önce sana sorulur, kendiliğinden ücret alınmaz."],
  ["Sayfam ne zaman yayına girer?", "Başvurudan sonra seni arayıp bilgileri doğruluyoruz ve fotoğraflarını alıyoruz. Doğrulama tamamlanmadan sayfa yayınlanmaz."],
  ["Bağımsız eğitmenim, stüdyom yok. Kayıt olabilir miyim?", "Evet. İlk adımda bağımsız eğitmen veya online eğitmen seçeneğini işaretle. Ders verdiğin bölgeyi yazman yeterli."],
  ["Ders talepleri bana nasıl ulaşacak?", "Şehrinde ders arayan biri talep bıraktığında ihtiyacına uyan stüdyolarla iletişime geçiyoruz. Talebin gelmesi veya üyeye dönüşmesi için garanti vermiyoruz."],
  ["Bilgilerimi sonra değiştirebilir miyim?", "Evet. Sağ alttaki canlı destekten veya info@pilatestopu.com adresinden yazman yeterli."],
  ["Kullanmadığım aletleri de satabilir miyim?", "Evet. İlk adımda ekipman satmak istediğini işaretlersen seni ikinci el alıcılarıyla ayrıca buluşturmaya çalışırız."],
];

export default function Page() {
  return (
    <div className="kap space-y-16 py-8 sm:py-12">
      <div className="max-w-3xl"><h1 className="baslik text-4xl sm:text-6xl">Stüdyonu ekle, şehrindekiler seni bulsun</h1>
        <p className="mt-4 text-lg leading-relaxed text-gri">6 kısa adım, yaklaşık 3 dakika. Kayıt ücretsiz, yarım bırakırsan kaldığın yerden sürer.</p>
        <p className="mt-3">Sorularını tek tek cevaplamak daha mı kolay? <SohbetDugmesi akis="studyo" className="font-semibold text-vurgu underline underline-offset-4">Sohbette kaydol</SohbetDugmesi></p></div>
      <Suspense><Kayit /></Suspense>
      <section><h2 className="baslik text-3xl">Kayıttan sonra ne oluyor?</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">{[["Doğrulama", "Seni arayıp adres, ders ve iletişim bilgilerini birlikte kontrol ediyoruz. Sahte kayıtları böyle önlüyoruz."], ["Kendi sayfan", "Derslerin, olanakların, fotoğrafların ve çalışma saatlerin tek sayfada toplanıyor; şehir ve ilçe listelerinde görünüyor."], ["Ders talepleri", "Şehrinde pilates arayan biri talep bıraktığında ders türü ve saatine uyan stüdyoları arıyoruz."]].map(([b, m]) => <div key={b} className="kart p-6"><h3 className="text-xl font-bold">{b}</h3><p className="mt-2 leading-relaxed text-gri">{m}</p></div>)}</div></section>
      <section className="grid gap-10 lg:grid-cols-2">
        <div><h2 className="baslik text-3xl">Daha çok aranan bir profil için</h2><ul className="mt-4 space-y-3">{["Deneme dersi verip vermediğini açık yaz. Yeni başlayan ilk bunu soruyor.", "Grup büyüklüğünü belirt. Dört kişilik ders ile on kişilik ders aynı şey değil.", "Eğitmenlerinin eğitimini ve deneyimini ekle.", "En az beş gerçek fotoğraf hazırla: giriş, ders alanı, aletler, soyunma odası, ekip.", "Otopark, asansör ve toplu taşıma bilgisini unutma.", "Ücretini yazmak istemiyorsan paket mantığını anlat."].map((x) => <li key={x} className="flex gap-3"><span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-vurgu" aria-hidden="true" /><span className="leading-relaxed">{x}</span></li>)}</ul></div>
        <Sss sss={sss} />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonld([{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sss.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) }])} />
    </div>
  );
}
