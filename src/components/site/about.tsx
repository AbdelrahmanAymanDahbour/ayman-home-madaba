"use client";

import { BUSINESS } from "@/lib/brand";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-warmwhite py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image side */}
          <div className="reveal relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden rounded-2xl">
              { }
              <img
                src="/images/showcase-detail.jpg"
                alt="تفاصيل أنيقة على مائدة طعام بلمسات ذهبية واخضر داكن"
                loading="lazy"
                className="ken-burns size-full object-cover"
                width={768}
                height={1344}
              />
            </div>
            {/* floating badge */}
            <div className="hidden sm:block absolute -bottom-6 -left-4 lg:-left-8 bg-forest text-warmwhite rounded-xl p-5 shadow-xl max-w-[230px]">
              <p className="font-serif text-gold text-[11px] tracking-[0.28em] uppercase">
                AYMAN HOME MADABA
              </p>
              <p className="mt-1 font-display text-base font-bold leading-tight">
                {BUSINESS.arName}
              </p>
              <p className="mt-2 text-xs text-ivory/70 leading-relaxed">
                مادبا — الأردن
              </p>
            </div>
            {/* decorative outline */}
            <div
              className="absolute -top-5 -right-5 w-28 h-28 border border-gold/40 rounded-xl -z-0"
              aria-hidden="true"
            />
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <div className="reveal flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
                عن المعرض
              </span>
            </div>

            <h2
              id="about-heading"
              className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest leading-tight"
            >
              بيت أجمل يبدأ من تفاصيله
            </h2>

            <p className="reveal reveal-delay-2 mt-5 text-base sm:text-lg text-foreground/85 leading-relaxed">
              {BUSINESS.description}
            </p>

            <p className="reveal reveal-delay-3 mt-4 text-base text-muted-foreground leading-relaxed">
              نسعى إلى توفير خيارات متنوعة تجمع بين الأناقة والعملية، لتساعدك
              على اختيار ما يناسب احتياجات بيتك.
            </p>

            {/* Values */}
            <div className="reveal reveal-delay-4 mt-8">
              <p className="sr-only">قيمنا</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
                {BUSINESS.values.map((v, i) => (
                  <span key={v} className="inline-flex items-center gap-3">
                    <span className="grid place-items-center size-9 rounded-full bg-ivory border border-gold/40 text-forest font-display text-sm font-bold">
                      {i + 1}
                    </span>
                    <span className="font-display text-base font-bold text-forest">
                      {v}
                    </span>
                    {i < BUSINESS.values.length - 1 && (
                      <span className="text-gold" aria-hidden="true">
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats / facts (truthful, no invented numbers) */}
            <dl className="reveal reveal-delay-5 mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-border pt-8">
              <div>
                <dt className="font-serif text-gold text-xs tracking-[0.2em] uppercase">
                  الموقع
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-forest leading-snug">
                  مادبا، الأردن
                </dd>
              </div>
              <div>
                <dt className="font-serif text-gold text-xs tracking-[0.2em] uppercase">
                  التخصّص
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-forest leading-snug">
                  الأدوات والمستلزمات المنزلية
                </dd>
              </div>
              <div>
                <dt className="font-serif text-gold text-xs tracking-[0.2em] uppercase">
                  الأقسام
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-forest leading-snug">
                  ستة أقسام رئيسية
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
