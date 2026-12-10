import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import AirplaneScrollbar from "@/components/AirplaneScrollbar";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import IntroOverlay from "@/components/IntroOverlay";
import WhatsAppButton from "@/components/WhatsAppButton";
import Script from "next/script";
import "./globals.css";

/* ── Typography: Inter for everything ── */

/* ── Body / UI font: Inter ── */
const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://avioraaviation.in'),
  title: {
    default: 'Aviora Aviation Academy — Pilot Training & Cabin Crew in Hyderabad',
    template: '%s | Aviora Aviation Academy',
  },
  description: 'India\'s premier aviation training institute. DGCA CPL, Cabin Crew, Global Training USA, and Type Rating. 100+ Graduates. 98% placement rate. Hyderabad.',
  keywords: ['pilot training India', 'DGCA CPL', 'cabin crew training Hyderabad', 'type rating India', 'aviation academy Hyderabad', 'commercial pilot training'],
  openGraph: {
    title: 'Aviora Aviation Academy — Pilot Training & Cabin Crew in Hyderabad',
    description: 'India\'s premier aviation training institute. DGCA CPL, Cabin Crew, Global Training USA, and Type Rating. 100+ Graduates. 98% placement rate. Hyderabad.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Aviora',
    url: 'https://avioraaviation.in',
    images: [{ url: 'https://avioraaviation.in/og-image.jpg', width: 1200, height: 630, alt: 'Aviora Aviation Academy' }],
  },
  twitter: { 
    card: 'summary_large_image',
    title: 'Aviora Aviation Academy — Pilot Training & Cabin Crew in Hyderabad',
    description: 'India\'s premier aviation training institute. DGCA CPL, Cabin Crew, Global Training USA, and Type Rating. 100+ Graduates. 98% placement rate. Hyderabad.',
    images: ['https://avioraaviation.in/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      </head>
      <body>
        {/* Google Analytics (GA4) */}
        <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-C1LVLCCEEC" />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-C1LVLCCEEC');
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["EducationalOrganization", "LocalBusiness"],
              "name": "Aviora Aviation Academy",
              "url": "https://avioraaviation.in",
              "logo": "https://avioraaviation.in/logos/Aviora%20Footer%20Logo.png",
              "telephone": "+91-6309342416",
              "email": "Admissions@avioraacademy.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Block No 5, 8-5-255/66, Inner Ring Road, Defence Colony, Kharmanghat",
                "addressLocality": "Hyderabad",
                "addressRegion": "Telangana",
                "postalCode": "500079",
                "addressCountry": "IN"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "17:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "09:00",
                  "closes": "15:00"
                }
              ],
              // TODO: Replace with exact Google Business Profile Maps URL for hasMap
              "hasMap": "https://maps.app.goo.gl/1mDtzgUFx5WT2NDX7?g_st=ic",
              "sameAs": [
                "https://www.instagram.com/aviora.aviation"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-6309342416",
                "contactType": "admissions",
                "email": "Admissions@avioraacademy.com"
              }
            })
          }}
        />
        
        <IntroOverlay />
        <CustomCursor />
        <AirplaneScrollbar />
        <Nav />
        <main style={{ minHeight: "100vh" }}>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
