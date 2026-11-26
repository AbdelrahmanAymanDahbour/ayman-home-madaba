"use client";

import Image from "next/image";
import { ArrowLeft, Phone, MapPin, MessageCircle, Award } from "lucide-react";
import { BUSINESS } from "@/lib/brand";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-svh flex items-end overflow-hidden bg-forest"
    >
      {/* Background image with subtle breathing */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="تشكيلة راقية من الأدوات المنزلية ومستلزمات المطبخ مرتبة على طاولة كريمية قرب نافذة مشمسة"
          fill
          preload
          sizes="100vw"
          className="ken-burns size-full object-cover"
        />
        {/* gradient overlays for readability */}
        <div className="absolute inset-0 bg-linear-to-l from-forest-deep/95 via-forest-deep/55 to-forest-deep/20" />
        <div className="absolute inset-0 bg-linear-to-t from-forest-deep/85 via-transparent to-forest-deep/30" />
      </div>

      {/* Decorative gold frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-6 lg:inset-8 border border-gold/25 rounded-sm hidden sm:block" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-28 pt-32">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="reveal flex items-center gap-3 mb-5 sm:mb-7">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span className="font-serif text-gold tracking-[0.32em] text-xs sm:text-sm uppercase">
              {BUSINESS.enName}
            </span>
          </div>

          {/* Heading */}
          <h1
            id="hero-heading"
            className="reveal reveal-delay-1 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-warmwhite leading-[1.15] tracking-tight"
          >
            كل ما يكمّل
            <br />
            <span className="text-gold">جمال بيتك</span>
          </h1>

          {/* Supporting text */}
          <p className="reveal reveal-delay-2 mt-5 sm:mt-7 text-base sm:text-lg leading-relaxed text-ivory/85 max-w-xl">
            اكتشف عالم الأدوات المنزلية ومستلزمات المطبخ، حيث تلتقي الأناقة
            بالعملية في تفاصيل تختارها لبيتك.
          </p>

          {/* CTAs */}
          <div className="reveal reveal-delay-3 mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollTo("categories")}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-forest-deep shadow-lg shadow-forest-deep/30 transition-all hover:bg-gold-soft hover:shadow-xl hover:shadow-forest-deep/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              <span>اكتشف أقسامنا</span>
              <ArrowLeft
                className="size-4 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href={getGeneralWhatsAppUrl(0)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-warmwhite/35 bg-warmwhite/0 px-7 py-3.5 text-sm sm:text-base font-semibold text-warmwhite backdrop-blur-sm transition-all hover:bg-warmwhite/10 hover:border-warmwhite/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>

          {/* Quick contact strip */}
          <div className="reveal reveal-delay-4 mt-10 sm:mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-ivory/70 text-sm">
            <span className="inline-flex items-center gap-2 text-gold-soft font-medium">
              <Award className="size-4 text-gold" aria-hidden="true" />
              <span>{BUSINESS.foundedLabel}</span>
            </span>
            <span className="hidden sm:inline-block h-4 w-px bg-gold/30" aria-hidden="true" />
            <a
              href={`tel:${BUSINESS.phoneIntl}`}
              className="inline-flex items-center gap-2 hover:text-gold transition-colors"
              dir="ltr"
            >
              <Phone className="size-4 text-gold" aria-hidden="true" />
              <span className="ltr-nums">{BUSINESS.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline-block h-4 w-px bg-gold/30" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-gold" aria-hidden="true" />
              <span>{BUSINESS.addressLine}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo("categories")}
        aria-label="انتقل إلى الأقسام"
        className="reveal reveal-delay-5 hidden lg:grid absolute bottom-8 left-1/2 -translate-x-1/2 place-items-center size-11 rounded-full border border-warmwhite/30 text-warmwhite hover:bg-warmwhite/10 transition-colors"
      >
        <span className="block h-8 w-px bg-warmwhite/40 animate-pulse" aria-hidden="true" />
      </button>
    </section>
  );
}
