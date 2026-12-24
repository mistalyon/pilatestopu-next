import type { Metadata } from "next";

const SITE_URL = "https://www.pilatestopu.com";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "PilatesTopu.com gizlilik politikası ve kişisel verilerin korunması. Verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi edinin.",
  alternates: { canonical: SITE_URL + "/gizlilik-politikasi" },
};

export default function GizlilikPolitikasiPage() {
  return (
    <div className="bg-white">
      <section className="bg-white border-b border-cizgi py-12">
        <div className="kap px-4 ">
          <h1 className="baslik text-4xl sm:text-5xl">Gizlilik Politikası</h1>
        </div>
      </section>
      <section className="kap px-4 py-12">
        <div className="prose max-w-[72ch]">
          <p className="text-gray-600 mb-6">Son güncelleme: Aralık 2026</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Toplanan Veriler</h2>
          <p className="text-gray-700 mb-4">Canlı destek, talep, stüdyo kaydı ve iletişim formlarında yazdığın bilgileri alırız: ad, telefon, isteğe bağlı e-posta, şehir ve talebine ait ayrıntılar. Stüdyo kaydında işletme bilgileri de alınır.</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Verilerin Kullanımı</h2>
          <p className="text-gray-700 mb-4">Bilgileri talebini cevaplamak ve seni aramak için kullanırız. Talebini karşılamak için gerekirse ilgili stüdyo, satıcı veya alıcı ile paylaşırız. Reklam amacıyla satmayız. Talepler, kendi müşteri takip sistemimizde ve veritabanı sağlayıcımızda saklanır.</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Çerezler (Cookies)</h2>
          <p className="text-gray-700 mb-4">Yarım kalan sohbet ve stüdyo kaydı, geri döndüğünde sürsün diye yalnız kendi cihazında saklanır. Tarayıcı verilerini temizleyerek silebilirsin. Canlı destek ekibine bağlandığında sohbet penceresi kendi çerezini kullanabilir.</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Veri Güvenliği</h2>
          <p className="text-gray-700 mb-4">Bağlantı şifrelidir. KVKK kapsamında bilgilerini görme, düzeltme ve silme hakkın var. Bunun için info@pilatestopu.com adresine yaz.</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. İletişim</h2>
          <p className="text-gray-700">Sorun olursa info@pilatestopu.com adresinden veya iletişim sayfasından bize ulaşabilirsin.</p>
        </div>
      </section>
    </div>
  );
}
