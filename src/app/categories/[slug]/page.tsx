import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock3,
  CreditCard,
  MessageCircle,
  Navigation,
  Phone,
  Truck,
} from "lucide-react";
import { AddToInquiryButton } from "@/components/site/add-to-inquiry-button";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import {
  BUSINESS,
  getCategories,
  getCategoryBySlug,
  getOtherCategories,
} from "@/lib/brand";
import { getSiteUrl } from "@/lib/site-url";
import { getCategoryWhatsAppUrl } from "@/lib/whatsapp";

type CategoryPageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return getCategories().map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/categories/${category.slug}`;
  const description = `${category.fullDesc} متوفر في ${BUSINESS.arName} في مادبا (${BUSINESS.foundedLabel}).`;

  return {
    title: category.name,
    description,
    keywords: [
      ...category.keywords,
      BUSINESS.arName,
      BUSINESS.enName,
      "أدوات منزلية مادبا",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${category.name} | ${BUSINESS.arName}`,
      description,
      url: canonicalUrl,
      siteName: BUSINESS.arName,
      locale: "ar_JO",
      type: "website",
      images: [
        {
          url: category.image,
          width: 1024,
          height: 1024,
          alt: category.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | ${BUSINESS.arName}`,
      description,
      images: [category.image],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/categories/${category.slug}`;
  const otherCategories = getOtherCategories(category.slug);
  const arabicKeywords = category.keywords.filter((kw) =>
    /[\u0600-\u06FF]/.test(kw)
  );
  const primaryPhone = BUSINESS.phones[0];
  const secondaryPhone = BUSINESS.phones[1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "أقسامنا",
            item: `${siteUrl}/#categories`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: category.name,
        description: category.fullDesc,
        url: pageUrl,
        image: `${siteUrl}${category.image}`,
        isPartOf: {
          "@type": "WebSite",
          name: BUSINESS.arName,
          url: siteUrl,
        },
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-warmwhite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main id="main" className="flex-1 pt-24 sm:pt-28 bg-warmwhite">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-4">
          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
          >
            <Link href="/" className="hover:text-forest transition-colors">
              الرئيسية
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/#categories"
              className="hover:text-forest transition-colors"
            >
              أقسامنا
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-forest">
              {category.name}
            </span>
          </nav>
        </div>

        {/* Category Hero */}
        <section
          aria-labelledby="category-title"
          className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-forest/5 shadow-sm">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest-deep/35 via-transparent to-transparent" />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                صورة توضيحية تعكس فئة القسم — للاطلاع على التشكيلة الفعلية
                المتوفرة حاليًا تواصل معنا عبر واتساب أو تفضل بزيارة المعرض في
                مادبا.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
                  {BUSINESS.enName}
                </span>
              </div>

              <h1
                id="category-title"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest leading-tight"
              >
                {category.name}
              </h1>

              <p className="mt-2 font-display text-lg font-semibold text-gold">
                {category.shortDesc}
              </p>

              <p className="mt-5 text-base sm:text-lg text-foreground/85 leading-relaxed">
                {category.fullDesc}
              </p>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                للاستفسار عن الأصناف والقياسات المتوفرة حاليًا في هذا القسم أو
                طلب صور من المعرض، يسعدنا تواصلك المباشر عبر واتساب أو زيارتنا
                في {BUSINESS.addressLine}
              </p>

              {arabicKeywords.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {arabicKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full border border-gold/40 bg-ivory/70 px-3.5 py-1 text-xs font-medium text-forest"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={getCategoryWhatsAppUrl(category.name, 0)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm sm:text-base font-semibold text-ivory shadow-sm transition-all hover:bg-forest-deep hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warmwhite"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  <span>استفسر عن هذا القسم عبر واتساب</span>
                </a>

                <AddToInquiryButton
                  category={category}
                  className="w-full py-3.5 text-sm sm:text-base"
                />

                <div className="grid sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${primaryPhone.intl}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-ivory/60 px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-gold/50 hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={`اتصل على ${primaryPhone.display}`}
                  >
                    <Phone className="size-4 text-gold" aria-hidden="true" />
                    <span>اتصال مباشر:</span>
                    <span className="ltr-nums" dir="ltr">
                      {primaryPhone.display}
                    </span>
                  </a>

                  <a
                    href={getCategoryWhatsAppUrl(category.name, 1)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-ivory/60 px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-gold/50 hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={`واتساب الرقم الثاني ${secondaryPhone.display}`}
                  >
                    <MessageCircle
                      className="size-4 text-gold"
                      aria-hidden="true"
                    />
                    <span>واتساب إضافي:</span>
                    <span className="ltr-nums" dir="ltr">
                      {secondaryPhone.display}
                    </span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                  <a
                    href={`tel:${secondaryPhone.intl}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-forest transition-colors"
                  >
                    <Phone className="size-3.5 text-gold" aria-hidden="true" />
                    <span>اتصال بالرقم الثاني:</span>
                    <span className="ltr-nums font-medium" dir="ltr">
                      {secondaryPhone.display}
                    </span>
                  </a>
                  <span className="text-border" aria-hidden="true">
                    •
                  </span>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-gold transition-colors"
                  >
                    <Navigation
                      className="size-3.5 text-gold"
                      aria-hidden="true"
                    />
                    <span>افتح الموقع المؤكّد على خرائط Google</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Store Assurance Strip */}
        <section
          aria-label="معلومات الخدمة والثقة"
          className="border-y border-border bg-ivory/60 py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-2xl bg-warmwhite border border-border p-5">
                <div className="flex items-center gap-2.5 text-forest">
                  <Truck className="size-5 text-gold shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold">التوصيل</h2>
                </div>
                <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.delivery.madaba}
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.delivery.governorates}
                </p>
              </div>

              <div className="rounded-2xl bg-warmwhite border border-border p-5">
                <div className="flex items-center gap-2.5 text-forest">
                  <CreditCard
                    className="size-5 text-gold shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base font-bold">طرق الدفع</h2>
                </div>
                <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.paymentMethods.join(" • ")}
                </p>
              </div>

              <div className="rounded-2xl bg-warmwhite border border-border p-5">
                <div className="flex items-center gap-2.5 text-forest">
                  <Clock3
                    className="size-5 text-gold shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base font-bold">
                    ساعات العمل
                  </h2>
                </div>
                <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.hours.weekdays}
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.hours.friday}
                </p>
              </div>

              <div className="rounded-2xl bg-warmwhite border border-border p-5">
                <div className="flex items-center gap-2.5 text-forest">
                  <Award className="size-5 text-gold shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold">
                    {BUSINESS.foundedLabel}
                  </h2>
                </div>
                <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                  أكثر من 25 عامًا من الخبرة والسمعة الطيبة في مادبا، الأردن.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Categories */}
        <section
          aria-labelledby="other-categories-heading"
          className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
                  استكشف المزيد
                </span>
              </div>
              <h2
                id="other-categories-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold text-forest"
              >
                تصفّح أقسامًا أخرى
              </h2>
            </div>

            <Link
              href="/#categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
              <span>العودة إلى جميع الأقسام</span>
            </Link>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherCategories.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/categories/${other.slug}`}
                  className="kb-hover group block overflow-hidden rounded-2xl bg-card border border-border transition-all duration-500 hover:shadow-[0_24px_50px_-20px_rgba(32,53,42,0.35)] hover:border-gold/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-forest/5">
                    <Image
                      src={other.image}
                      alt={other.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="size-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-forest-deep/65 via-forest-deep/5 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-display text-xl font-bold text-warmwhite drop-shadow-sm">
                        {other.name}
                      </h3>
                      <p className="mt-1 text-sm text-ivory/85">
                        {other.shortDesc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {other.fullDesc}
                    </p>
                    <span className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:text-gold transition-colors">
                      <span>تصفّح</span>
                      <ArrowLeft
                        className="size-4 transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
