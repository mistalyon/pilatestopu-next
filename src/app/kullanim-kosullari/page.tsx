import type { Metadata } from "next";

const SITE_URL = "https://www.pilatestopu.com";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
  description:
    "PilatesTopu.com kullanım koşulları ve hizmet şartları. Platformu kullanmadan önce lütfen okuyunuz.",
  alternates: { canonical: SITE_URL + "/kullanim-kosullari" },
};

export default function KullanimKosullariPage() {
  return (
    <div className="bg-white">
      <section className="bg-white border-b border-cizgi py-12">
        <div className="kap px-4 ">
          <h1 className="baslik text-4xl sm:text-5xl">Kullanım Koşulları</h1>
        </div>
      </section>
      <section className="kap px-4 py-12">
        <div className="prose max-w-[72ch]">
          <p className="text-gray-600 mb-6">Son güncelleme: Aralık 2026</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Genel Koşullar</h2>
          <p className="text-gray-700 mb-4">
            PilatesTopu.com web sitesini kullanarak aşağıdaki koşulları kabul
            etmiş sayılırsınız.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Hizmet Kapsamı</h2>
          <p className="text-gray-700 mb-4">
            PilatesTopu, Türkiye genelindeki pilates salonlarını listeleyen bir rehber
            platformudur.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Fikri Mülkiyet</h2>
          <p className="text-gray-700 mb-4">
            Sitedeki tüm içerikler, tasarımlar ve logolar PilatesTopu&apos;na aittir.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Sorumluluk Reddi</h2>
          <p className="text-gray-700 mb-4">
            Platform üzerinde listelenen işletmelerin hizmet kalitesi konusunda PilatesTopu
            sorumluluk kabul etmez.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Değişiklikler</h2>
          <p className="text-gray-700">
            PilatesTopu, bu kullanım koşullarını önceden haber vermeksizin
            değiştirme hakkını saklı tutar.
          </p>
        </div>
      </section>
    </div>
  );
}
