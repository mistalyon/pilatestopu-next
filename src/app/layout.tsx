import type { Metadata } from 'next';
import { Suspense } from 'react';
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

// Stil güvencesi: bir eklenti sayfayı bozup React'e baştan kurdurursa stil dosyası <head>'den düşebiliyor.
// Bu küçük betik dosyanın hep yerinde olmasını sağlar.
const STIL_GUVENCESI = `(function(){var h=[],d=document;function b(){d.querySelectorAll('link[rel="stylesheet"][href^="/_next/"]').forEach(function(l){var u=l.getAttribute('href');if(h.indexOf(u)<0)h.push(u)})}function k(){b();if(!d.head)return;h.forEach(function(u){if(!d.querySelector('link[rel="stylesheet"][href="'+u+'"]')){var l=d.createElement('link');l.rel='stylesheet';l.href=u;d.head.appendChild(l)}})}b();new MutationObserver(k).observe(d,{childList:true,subtree:true})})()`;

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
        <script dangerouslySetInnerHTML={{ __html: STIL_GUVENCESI }} />
        <Suspense><Header /></Suspense>
        <main className="min-h-screen">{children}</main>
        <Footer />
          <WhatsAppButton />
      </body>
    </html>
  );
}
