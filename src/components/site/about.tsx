import Image from "next/image";
import { BUSINESS } from "@/lib/brand";
import { cn } from "@/lib/utils";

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
            <div className="relative aspect-4/5 sm:aspect-5/4 lg:aspect-4/5 overflow-hidden rounded-2xl">
              <Image
                src="/images/showcase-detail.jpg"
                alt="تفاصيل أنيقة على مائدة طعام بلمسات ذهبية واخضر داكن"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="ken-burns size-full object-cover"
              />
            </div>
            {/* floating badge */}
            <div className="hidden sm:block absolute -bottom-6 -left-4 lg:-left-8 bg-forest text-warmwhite rounded-xl p-5 shadow-xl max-w-57.5">
              <p className="font-serif text-gold text-[11px] tracking-[0.28em] uppercase">
                AYMAN HOME MADABA
              </p>
              <p className="mt-1 font-display text-base font-bold leading-tight">
                {BUSINESS.arName}
              </p>
              <p className="mt-2 text-xs text-ivory/70 leading-relaxed">
                مادبا، الأردن — {BUSINESS.foundedLabel}
              </p>
            </div>
            {/* decorative outline */}
            <div
              className="absolute -top-5 -right-5 w-28 h-28 border border-gold/40 rounded-xl z-0"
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

            {/* Stats / facts (verified store facts) */}
            <dl className="reveal reveal-delay-5 mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-border pt-8">
              <div>
                <dt className="font-serif text-gold text-xs tracking-[0.2em] uppercase">
                  التأسيس والخبرة
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-forest leading-snug">
                  {BUSINESS.foundedLabel} (أكثر من 25 عامًا)
                </dd>
              </div>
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
                  الأقسام
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-forest leading-snug">
                  ستة أقسام رئيسية
                </dd>
              </div>
            </dl>

            {/* Verified featured brands */}
            <div className="reveal reveal-delay-6 mt-8 border-t border-border pt-7">
              <p className="text-xs font-semibold text-muted-foreground">
                من أبرز العلامات التجارية المتوفرة لدينا
              </p>
              <ul className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4">
                {BUSINESS.featuredBrands.map((brand) => (
                  <li
                    key={brand.en}
                    className="flex min-h-22 flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-warmwhite px-3 py-3 text-center transition-colors hover:border-gold/50"
                  >
                    {brand.logo ? (
                      <>
                        <Image
                          src={brand.logo.src}
                          alt={`شعار ${brand.ar} — ${brand.en}`}
                          width={brand.logo.width}
                          height={brand.logo.height}
                          unoptimized={brand.logo.unoptimized}
                          className={cn(
                            "h-8 sm:h-9 w-auto max-w-full object-contain",
                            brand.logo.blendMultiply && "mix-blend-multiply"
                          )}
                        />
                        <span className="text-[11px] font-medium text-muted-foreground">
                          {brand.ar}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-display text-base font-bold text-forest leading-tight">
                          {brand.ar}
                        </span>
                        <span className="font-serif text-[11px] tracking-[0.18em] text-gold uppercase">
                          {brand.en}
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
