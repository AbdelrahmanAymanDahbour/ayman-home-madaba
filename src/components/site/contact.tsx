"use client";

import { Phone, MapPin, Navigation, MessageCircle, Clock3 } from "lucide-react";
import { BUSINESS } from "@/lib/brand";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: copy + actions */}
          <div className="lg:col-span-6">
            <div className="reveal flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
                تواصل معنا
              </span>
            </div>

            <h2
              id="contact-heading"
              className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest leading-tight"
            >
              نحن في مادبا، بانتظار زيارتك
            </h2>

            <p className="reveal reveal-delay-2 mt-4 text-base sm:text-lg text-foreground/80 leading-relaxed max-w-xl">
              يسعدنا استقبالك في معرض أيمن للأدوات المنزلية للاطلاع على
              التشكيلة المتوفرة، أو التواصل معنا هاتفيًا للاستفسار عن الأقسام
              والأصناف.
            </p>

            {/* Contact cards */}
            <div className="reveal reveal-delay-3 mt-8 grid sm:grid-cols-2 gap-4">
              {/* Phone */}
              <a
                href={`tel:${BUSINESS.phoneIntl}`}
                className="group flex items-start gap-4 rounded-2xl bg-warmwhite border border-border p-5 hover:border-gold/50 hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label={`اتصل على الرقم ${BUSINESS.phoneDisplay}`}
              >
                <span className="grid place-items-center size-11 rounded-full bg-forest text-gold shrink-0 group-hover:bg-forest-deep transition-colors">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="font-serif text-gold text-[11px] tracking-[0.22em] uppercase">
                    اتصال مباشر
                  </span>
                  <span
                    className="mt-1 font-display text-xl font-bold text-forest ltr-nums"
                    dir="ltr"
                  >
                    {BUSINESS.phoneDisplay}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    اضغط للاتصال مباشرة
                  </span>
                </span>
              </a>

              {/* WhatsApp (only display the prompt — owner must confirm WA registration) */}
              <a
                href={`https://wa.me/${BUSINESS.phoneIntl.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl bg-warmwhite border border-border p-5 hover:border-gold/50 hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label="تواصل عبر واتساب"
              >
                <span className="grid place-items-center size-11 rounded-full bg-forest text-gold shrink-0 group-hover:bg-forest-deep transition-colors">
                  <MessageCircle className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="font-serif text-gold text-[11px] tracking-[0.22em] uppercase">
                    مراسلة
                  </span>
                  <span className="mt-1 font-display text-base font-bold text-forest leading-tight">
                    تواصل عبر واتساب
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground leading-snug">
                    متاح إذا كان الرقم مسجّلًا على واتساب
                  </span>
                </span>
              </a>

              {/* Address */}
              <div className="sm:col-span-2 rounded-2xl bg-forest text-warmwhite p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid place-items-center size-11 rounded-full bg-gold/15 text-gold shrink-0">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <p className="font-serif text-gold text-[11px] tracking-[0.22em] uppercase">
                      العنوان
                    </p>
                    <p className="mt-1 font-display text-base sm:text-lg font-semibold text-warmwhite leading-relaxed">
                      {BUSINESS.addressLine}
                    </p>
                    <p className="mt-1 text-xs text-ivory/60">
                      {BUSINESS.arName} — {BUSINESS.enName}
                    </p>

                    <a
                      href={BUSINESS.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-deep hover:bg-gold-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warmwhite"
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      <span>افتح الموقع على خرائط Google</span>
                    </a>
                    <p className="mt-3 text-[11px] text-ivory/45 leading-relaxed">
                      الرابط يعتمد على بحث Google Maps بالعنوان المقدّم. يمكن
                      استبداله لاحقًا بالموقع المؤكّد بمجرد تثبيت الإحداثيات.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours notice (truthful: no invented hours) */}
            <p className="reveal reveal-delay-4 mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground bg-warmwhite/60 border border-border rounded-full px-4 py-2">
              <Clock3 className="size-3.5 text-gold" aria-hidden="true" />
              <span>
                للاطلاع على ساعات العمل، يرجى الاتصال بنا أو زيارة المعرض.
              </span>
            </p>
          </div>

          {/* Right: map embed (search-based, no invented pin) */}
          <div className="lg:col-span-6 reveal reveal-delay-2">
            <div className="relative h-full min-h-[360px] rounded-2xl overflow-hidden border border-border bg-warmwhite">
              <iframe
                title="موقع معرض أيمن للأدوات المنزلية على خرائط Google"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  "معرض أيمن للأدوات المنزلية مادبا شارع العشاق مقابل مطعم الساعة"
                )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="absolute inset-0 size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute top-4 right-4 bg-warmwhite/95 backdrop-blur-sm rounded-xl shadow-md px-4 py-3 max-w-[260px]">
                <p className="font-display text-sm font-bold text-forest">
                  {BUSINESS.arName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.addressLine}
                </p>
                <a
                  href={BUSINESS.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-gold transition-colors"
                >
                  <Navigation className="size-3.5" aria-hidden="true" />
                  <span>افتح في خرائط Google</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
