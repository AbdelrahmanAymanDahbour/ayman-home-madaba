import type { Metadata, Viewport } from "next";
import { Cairo, Tajawal, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/brand";
import { getSiteUrl } from "@/lib/site-url";
import { InquiryListProvider } from "@/components/site/inquiry-list-provider";
import { InquiryListSheet } from "@/components/site/inquiry-list-sheet";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { Toaster } from "@/components/ui/toaster";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "معرض أيمن للأدوات المنزلية | AYMAN HOME MADABA",
    template: "%s | معرض أيمن للأدوات المنزلية",
  },
  description:
    "تعرّف على أقسام الأدوات المنزلية ومستلزمات المطبخ في معرض أيمن للأدوات المنزلية في مادبا — الطناجر والمقالي، الصحون والكاسات، أدوات المائدة، أدوات التخزين، الأجهزة المنزلية وأدوات المطبخ. تواصل معنا للاستفسار.",
  keywords: [
    "معرض أيمن للأدوات المنزلية",
    "AYMAN HOME MADABA",
    "أدوات منزلية مادبا",
    "مستلزمات المطبخ مادبا",
    "أدوات المائدة",
    "الطناجر والمقالي",
    "الأجهزة المنزلية",
    "Madaba homeware",
  ],
  authors: [{ name: "Ayman Home Madaba" }],
  creator: "Ayman Home Madaba",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "معرض أيمن للأدوات المنزلية | AYMAN HOME MADABA",
    description:
      "اكتشف أقسام الأدوات المنزلية ومستلزمات المطبخ في معرض أيمن للأدوات المنزلية في مادبا، حيث تلتقي الأناقة بالعملية.",
    url: SITE_URL,
    siteName: "معرض أيمن للأدوات المنزلية",
    locale: "ar_JO",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1344,
        height: 768,
        alt: "تشكيلة من الأدوات المنزلية ومستلزمات المطبخ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "معرض أيمن للأدوات المنزلية | AYMAN HOME MADABA",
    description:
      "اكتشف أقسام الأدوات المنزلية ومستلزمات المطبخ في معرض أيمن للأدوات المنزلية في مادبا.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#20352A",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    name: BUSINESS.arName,
    alternateName: BUSINESS.enName,
    url: SITE_URL,
    foundingDate: String(BUSINESS.foundedYear),
    description:
      "معرض متخصص في بيع الأدوات والمستلزمات المنزلية ومستلزمات المطبخ في مادبا منذ عام 2000.",
    image: `${SITE_URL}/images/hero.jpg`,
    logo: `${SITE_URL}/images/logo.png`,
    telephone: BUSINESS.phoneIntl,
    hasMap: BUSINESS.mapsUrl,
    sameAs: [BUSINESS.social.facebook],
    paymentAccepted: "Cash, CliQ, Visa",
    currenciesAccepted: "JOD",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: BUSINESS.hours.opens,
        closes: BUSINESS.hours.closes,
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "شارع العشاق سابقًا، مقابل مطعم الساعة",
      addressLocality: "مادبا",
      addressCountry: "JO",
    },
    areaServed: "Madaba, Jordan",
    contactPoint: BUSINESS.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.intl,
      contactType: "customer service",
      availableLanguage: ["ar"],
    })),
  };

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} ${tajawal.variable} ${cormorant.variable} font-sans antialiased bg-background text-foreground pb-20 lg:pb-0`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-100 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ivory focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
        >
          تخطَّ إلى المحتوى الرئيسي
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <InquiryListProvider>
          {children}
          <InquiryListSheet />
          <MobileActionBar />
          <Toaster />
        </InquiryListProvider>
      </body>
    </html>
  );
}
