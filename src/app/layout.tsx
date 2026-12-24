import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  title: {
    default: 'Pilates Topu, Pilates Ürünleri ve Stüdyolar | PilatesTopu',
    template: '%s | PilatesTopu',
  },
  description: 'Boyuna uygun pilates topunu bul, pilates ürünlerinin fiyatlarını karşılaştır, reformer al veya sat, şehrindeki stüdyoları gör.',
  authors: [{ name: 'PilatesTopu.com' }],
  creator: 'PilatesTopu',
  publisher: 'PilatesTopu',
  icons: {
    icon: '/images/favicon.svg',
  },
  metadataBase: new URL('https://www.pilatestopu.com'),
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://www.pilatestopu.com',
    siteName: 'PilatesTopu',
    title: 'Türkiye\'nin Pilates Rehberi | PilatesTopu',
    description: 'Türkiye için pilates rehberi. Pilates topu, ürünler, reformer ve stüdyolar.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Türkiye\'nin Pilates Rehberi | PilatesTopu',
    description: 'Türkiye için pilates rehberi. Pilates topu, ürünler, reformer ve stüdyolar.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_ID || '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_title: document.title,
                  page_location: window.location.href,
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
          <WhatsAppButton />
      </body>
    </html>
  );
}
