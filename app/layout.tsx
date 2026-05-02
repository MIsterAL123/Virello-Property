import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { faqs } from "@/data/faq";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://virelloproperty.id"),
  title:
    "Virello Property - Rumah KPR DP Ringan di Bekasi, Bogor, Depok, Tangerang",
  description:
    "Virello Property membantu Anda menemukan rumah dijual murah dengan DP ringan dan KPR mudah di Bekasi, Bogor, Depok, Tangerang, dan Jakarta. Konsultasi gratis sekarang!",
  keywords: [
    "rumah dijual",
    "rumah murah",
    "rumah KPR",
    "rumah DP ringan",
    "properti Bekasi",
    "rumah pertama",
    "perumahan strategis",
    "rumah Bogor",
    "rumah Depok",
    "rumah Jabodetabek",
    "beli rumah pertama",
  ],
  authors: [{ name: "Virello Property" }],
  openGraph: {
    title: "Virello Property - Rumah Impian Mulai 300 Jutaan di Jabodetabek",
    description:
      "Temukan rumah dijual dengan DP ringan dan proses KPR mudah. Bekasi, Bogor, Depok, Tangerang, Jakarta. Konsultasi gratis!",
    url: "https://virelloproperty.id",
    siteName: "Virello Property",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Virello Property - Rumah KPR DP Ringan Jabodetabek",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virello Property - Rumah KPR DP Ringan di Jabodetabek",
    description:
      "Rumah dijual mulai 300 jutaan. DP ringan, KPR mudah, lokasi strategis di Bekasi, Bogor, Depok, Tangerang.",
    images: ["/images/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://virelloproperty.id" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Virello Property",
  url: "https://virelloproperty.id",
  logo: "https://virelloproperty.id/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+62812-3456-7890",
    contactType: "customer service",
    areaServed: "ID",
    availableLanguage: "Indonesian",
  },
  sameAs: [],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Virello Property",
  image: "https://virelloproperty.id/images/og-image.jpg",
  url: "https://virelloproperty.id",
  telephone: "+62812-3456-7890",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Sudirman No. 88",
    addressLocality: "Jakarta Selatan",
    postalCode: "12190",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -6.2088,
    longitude: 106.8456,
  },
  areaServed: ["Bekasi", "Bogor", "Depok", "Tangerang", "Jakarta Selatan"],
  priceRange: "Rp 300.000.000 - Rp 800.000.000",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} min-h-screen bg-offwhite text-charcoal`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
        <header>
          <Navbar />
        </header>
        <main className="overflow-x-hidden pt-20 md:pt-24">{children}</main>
        <footer>
          <Footer />
        </footer>
        <WhatsAppButton />
      </body>
    </html>
  );
}
