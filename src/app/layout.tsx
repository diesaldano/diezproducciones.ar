import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { ThemeProvider } from "@/lib/theme-context";
import { BackToTop } from "@/components/back-to-top";
import "./globals.css";

// Optimize fonts with next/font
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
  preload: true, // ✅ Preload hero font
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
};

// Complete SEO metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://diezproducciones.ar"),
  title: "DIEZ PRODUCCIONES | Producción de espectáculos en Tucumán",
  description: "DIEZ Producciones. Producción de espectáculos, música y experiencias en vivo en Tucumán, Argentina.",
  keywords: [
    "Diez Producciones",
    "producción de espectáculos",
    "producción de eventos",
    "música en vivo",
    "gestión cultural",
    "Tucumán",
    "Argentina"
  ],
  authors: [{ name: "Diez Producciones" }],
  creator: "Diez Producciones",
  publisher: "Diez Producciones",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://diezproducciones.ar",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://diezproducciones.ar",
    siteName: "Diez Producciones",
    title: "DIEZ PRODUCCIONES | Producción de espectáculos",
    description: "Producción de espectáculos, música y experiencias en vivo en Tucumán, Argentina.",
    images: [
      {
        url: "/fotos/foto-promo.jpg",
        width: 1200,
        height: 630,
        alt: "DIEZ Producciones",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@diezproducciones.ar",
    creator: "@diezproducciones.ar",
    title: "DIEZ PRODUCCIONES | Producción de espectáculos",
    description: "Producción de espectáculos, música y experiencias en vivo en Tucumán, Argentina.",
    images: ["/fotos/foto-promo.jpg"],
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${bebasNeue.variable} ${montserrat.variable}`}>
      <head>
        {/* Google Tag Manager */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
        )}
        
        <meta name="theme-color" content="#000000" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="canonical" href="https://diezproducciones.ar" />
        <link rel="icon" href="/favicon.svg" />
        
        {/* ✅ PHASE 2: Font & Resource Optimization */}
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for services used by the site */}
        <link rel="dns-prefetch" href="https://supabase.co" />
        {/* Institutional structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "DIEZ Producciones",
              url: "https://diezproducciones.ar",
              email: "diez.producciones.arg@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Tucumán",
                addressCountry: "AR"
              },
              sameAs: ["https://www.instagram.com/diezproducciones.ar/"]
            }),
          }}
        />
        {/* Theme setup script (runs before render to prevent FOUC) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('landing-theme') || 'light';
                const html = document.documentElement;
                if (theme === 'dark') {
                  html.classList.add('dark');
                  html.classList.remove('light');
                } else {
                  html.classList.add('light');
                  html.classList.remove('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
