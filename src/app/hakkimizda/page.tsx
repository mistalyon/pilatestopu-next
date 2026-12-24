import { Metadata } from "next";
import Link from "next/link";

const SITE_URL = "https://pilatestopu.com";

export const metadata: Metadata = {
  title: "Hakkımızda – Türkiye'nin Pilates Rehberi",
  description:
    "PilatesTopu, Türkiye genelinde 81 ilde pilates salonlarını, eğitmenlerini ve ekipmanlarını keşfetmenizi sağlayan ücretsiz rehber platformudur.",
  alternates: { canonical: SITE_URL + "/hakkimizda" },
  openGraph: {
    title: "Hakkımızda – Türkiye'nin Pilates Rehberi",
    description:
      "PilatesTopu, Türkiye genelinde pilates salonlarını ve eğitmenlerini keşfetmenizi sağlayan ücretsiz rehber platformudur.",
    url: SITE_URL + "/hakkimizda",
    type: "website",
    siteName: "PilatesTopu",
  },
};

export default function HakkimizdaPage() {
  const aboutLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "PilatesTopu Hakkında",
    description: "Türkiye'nin en kapsamlı pilates rehberi.",
    url: SITE_URL + "/hakkimizda",
    isPartOf: { "@type": "WebSite", name: "PilatesTopu", url: SITE_URL },
    mainEntity: {
      "@type": "Organization",
      name: "PilatesTopu",
      url: SITE_URL,
      foundingDate: "2022",
      areaServed: { "@type": "Country", name: "Türkiye" },
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }}
      />
      <section className="bg-white border-b border-cizgi py-16 text-murekkep text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hakkımızda</h1>
          <p className="text-lg text-gri">
            Türkiye&apos;nin en kapsamlı pilates platformu
          </p>
        </div>
      </section>
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-6 text-gray-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-gray-900">Biz Kimiz?</h2>
          <p>
            PilatesTopu, Türkiye genelinde pilates salonlarını, eğitmenlerini ve
            derslerini keşfetmenizi sağlayan kapsamlı bir rehber platformudur.
          </p>
          <h2 className="text-2xl font-bold text-gray-900">Misyonumuz</h2>
          <p>
            Reformer pilates, mat pilates, klinik pilates ve daha fazlası hakkında
            doğru ve güncel bilgiye ulaşmanızı sağlıyoruz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Link href="/iletisim" className="bg-vurgu text-white px-8 py-3 rounded-full font-semibold hover:bg-vurgu-koyu transition text-center">
              İletişime Geçin
            </Link>
            <Link href="/is-ortakligi" className="border-2 border-vurgu text-vurgu px-8 py-3 rounded-full font-semibold hover:bg-vurgu hover:text-white transition text-center">
              İş Ortaklığı Başvurusu
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
