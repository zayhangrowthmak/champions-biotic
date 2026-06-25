import type { Metadata } from "next";
import { Urbanist, Inter } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const siteUrl = "https://championbiotics.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Champion Biotics | Healthy Liver Probiotic Shot",
    template: "%s | Champion Biotics",
  },
  description:
    "Champion Biotics Healthy Liver is a 2oz pre-drink probiotic shot with 60B CFU, Milk Thistle, DHM and Electrolytes. Armor your gut and liver before the night begins — wake up sharp.",
  keywords: [
    "probiotic shot",
    "liver support supplement",
    "before drinking supplement",
    "healthy liver",
    "hangover prevention",
    "DHM supplement",
    "milk thistle shot",
    "gut health",
    "60 billion CFU",
    "champion biotics",
  ],
  authors: [{ name: "Champion Biotics" }],
  creator: "Champion Biotics",
  publisher: "Champion Biotics LLC",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Champion Biotics",
    title: "Champion Biotics — Armor Up. Show Up.",
    description:
      "The 2oz pre-drink probiotic shot that protects your liver so you wake up sharp. 60B CFU · Milk Thistle · DHM · Electrolytes.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Champion Biotics Healthy Liver Probiotic Shot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Champion Biotics — Armor Up. Show Up.",
    description:
      "The 2oz probiotic shot that shields your gut and liver before the night begins.",
    images: ["/og-image.jpg"],
    creator: "@championbiotics",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Healthy Liver 2oz Probiotic Shot",
    brand: { "@type": "Brand", name: "Champion Biotics" },
    description:
      "A 2oz pre-drink probiotic shot with 60 billion CFU probiotics, Milk Thistle (80% Silymarin), Dihydromyricetin (DHM), Vitamin B3, and a 4-mineral Electrolyte Complex.",
    url: siteUrl,
    image: `${siteUrl}/images/bottle.png`,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "14.99",
      highPrice: "47.99",
      offerCount: "4",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "2400",
    },
  };

  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
