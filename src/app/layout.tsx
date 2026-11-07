import type { Metadata, Viewport } from "next";
import { Cairo, Tajawal, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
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

const SITE_URL = "https://ayman-home-madaba.example";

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
    name: "معرض أيمن للأدوات المنزلية",
    alternateName: "AYMAN HOME MADABA",
    description:
      "معرض متخصص في بيع الأدوات والمستلزمات المنزلية ومستلزمات المطبخ في مادبا.",
    image: "/images/hero.jpg",
    logo: "/images/logo.png",
    telephone: "+962776066531",
    address: {
      "@type": "PostalAddress",
      streetAddress: "شارع العشاق سابقًا، مقابل مطعم الساعة",
      addressLocality: "مادبا",
      addressCountry: "JO",
    },
    areaServed: "Madaba, Jordan",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+962776066531",
      contactType: "customer service",
      availableLanguage: ["ar"],
    },
  };

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} ${tajawal.variable} ${cormorant.variable} font-sans antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
