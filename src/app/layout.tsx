import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import { ToastProvider } from "@/components/ui";
import { siteConfig } from "@/data/siteConfig";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Trophy House Indore — Quality Awards, Trophies & Medals",
    template: "%s | Trophy House Indore",
  },
  description:
    "Manufacturer and supplier of wood, acrylic, ABS and metal trophies, medals, badges and mementoes. Three showrooms in Indore and Sanwer Road factory.",
  keywords: [
    "Trophy House Indore",
    "Trophy manufacturer Indore",
    "Wooden trophies Indore",
    "Acrylic awards Indore",
    "Metal cups Indore",
    "Medals Indore",
    "Badges manufacturer Indore",
    "Corporate awards Indore",
  ],
  authors: [{ name: "Trophy House Indore" }],
  creator: "Trophy House Indore",
  publisher: "Trophy House Indore",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Trophy House Indore — Quality Awards, Trophies & Medals",
    description:
      "Trophies, medals, badges and mementoes manufactured in our Indore factory. Three showrooms across Indore.",
    images: [
      {
        url: "/logo.png",
        width: 200,
        height: 200,
        alt: "Trophy House Indore Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Trophy House Indore — Quality Awards, Trophies & Medals",
    description:
      "Manufacturer and supplier of trophies, medals and mementoes in Indore.",
    images: ["/logo.png"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Trophy House",
  alternateName: "Trophy House Indore",
  image: `${siteConfig.url}/logo.png`,
  url: siteConfig.url,
  telephone: siteConfig.phones[0],
  email: siteConfig.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "166, Usha Nagar Extn.",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    postalCode: "452009",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "22.7001",
    longitude: "75.8333",
  },
  department: [
    {
      "@type": "LocalBusiness",
      name: "Trophy House — Jawahar Marg Showroom",
      address: {
        "@type": "PostalAddress",
        streetAddress: "74, Jawahar Marg, Nandlal Pura Square",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
      telephone: siteConfig.phones[0],
    },
    {
      "@type": "LocalBusiness",
      name: "Trophy House — Sanwer Road Factory & Showroom",
      address: {
        "@type": "PostalAddress",
        streetAddress: "149, Sector - D2, Sanwer Road, Industrial Area",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
      telephone: siteConfig.phones[1],
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Trophy House Indore",
  url: siteConfig.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteConfig.url}/search/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preconnect"
          href="https://ik.imagekit.io"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://ik.imagekit.io" />
        {/* Anti-FOUC theme hydration script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("th-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-gold-foil focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-deep focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ToastProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBottomBar />
        </ToastProvider>

        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZSVZ9KB868"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZSVZ9KB868');
          `}
        </Script>
      </body>
    </html>
  );
}
