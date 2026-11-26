import {
  Phone,
  MapPin,
  Navigation,
  MessageCircle,
  Clock3,
  CreditCard,
  Truck,
} from "lucide-react";
import { CopyButton } from "@/components/site/copy-button";
import { BUSINESS } from "@/lib/brand";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Contact() {
  const primaryPhone = BUSINESS.phones[0];
  const secondaryPhone = BUSINESS.phones[1];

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
              التشكيلة المتوفرة، أو التواصل معنا هاتفيًا وعبر واتساب للاستفسار
              عن الأقسام والأصناف.
            </p>

            {/* Contact cards */}
            <div className="reveal reveal-delay-3 mt-8 grid sm:grid-cols-2 gap-4">
              {/* Direct Call Card (both verified numbers) */}
              <div className="flex items-start gap-4 rounded-2xl bg-warmwhite border border-border p-5 hover:border-gold/50 hover:shadow-md transition-all">
                <span className="grid place-items-center size-11 rounded-full bg-forest text-gold shrink-0">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div className="flex-1 min-w-0 flex flex-col">
                  <span className="font-serif text-gold text-[11px] tracking-[0.22em] uppercase">
                    اتصال مباشر
                  </span>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${primaryPhone.intl}`}
                      className="font-display text-xl font-bold text-forest ltr-nums hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
                      dir="ltr"
                      aria-label={`اتصل على الرقم الرئيسي ${primaryPhone.display}`}
                    >
                      {primaryPhone.display}
                    </a>
                    <CopyButton
                      value={primaryPhone.display}
                      label="نسخ"
                      ariaLabel={`نسخ الرقم الرئيسي ${primaryPhone.display}`}
                      successTitle="تم نسخ رقم الهاتف"
                      variant="light"
                      className="px-2.5 py-1 text-xs"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${secondaryPhone.intl}`}
                      className="font-display text-base font-semibold text-forest/80 ltr-nums hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
                      dir="ltr"
                      aria-label={`اتصل على الرقم الثاني ${secondaryPhone.display}`}
                    >
                      {secondaryPhone.display}
                    </a>
                    <CopyButton
                      value={secondaryPhone.display}
                      label="نسخ"
                      ariaLabel={`نسخ الرقم الثاني ${secondaryPhone.display}`}
                      successTitle="تم نسخ رقم الهاتف"
                      variant="light"
                      className="px-2.5 py-1 text-xs"
                    />
                  </div>
                  <span className="mt-1.5 text-xs text-muted-foreground">
                    اضغط للاتصال مباشرة أو انسخ الرقم
                  </span>
                </div>
              </div>

              {/* Confirmed WhatsApp Card */}
              <div className="flex items-start gap-4 rounded-2xl bg-warmwhite border border-border p-5 hover:border-gold/50 hover:shadow-md transition-all">
                <span className="grid place-items-center size-11 rounded-full bg-forest text-gold shrink-0">
                  <MessageCircle className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-serif text-gold text-[11px] tracking-[0.22em] uppercase">
                    واتساب المعرض
                  </span>
                  <a
                    href={getGeneralWhatsAppUrl(0)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 font-display text-base font-bold text-forest leading-tight hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
                  >
                    تواصل عبر واتساب
                  </a>
                  <a
                    href={getGeneralWhatsAppUrl(0)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-sm font-semibold text-forest/85 ltr-nums hover:text-gold transition-colors"
                    dir="ltr"
                    aria-label={`مراسلة واتساب ${primaryPhone.display}`}
                  >
                    {primaryPhone.display}
                  </a>
                  <a
                    href={getGeneralWhatsAppUrl(1)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 text-xs font-medium text-muted-foreground ltr-nums hover:text-forest transition-colors"
                    dir="ltr"
                    aria-label={`مراسلة واتساب الرقم الثاني ${secondaryPhone.display}`}
                  >
                    {secondaryPhone.display}
                  </a>
                </div>
              </div>

              {/* Address + Verified Maps + Official Facebook */}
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

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={BUSINESS.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-deep hover:bg-gold-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warmwhite"
                      >
                        <Navigation className="size-4" aria-hidden="true" />
                        <span>افتح الموقع على خرائط Google</span>
                      </a>
                      <CopyButton
                        value={BUSINESS.addressLine}
                        label="نسخ العنوان"
                        ariaLabel="نسخ عنوان المعرض"
                        successTitle="تم نسخ العنوان"
                        variant="dark"
                        className="px-5 py-2.5 text-sm"
                      />
                      <a
                        href={BUSINESS.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-warmwhite hover:bg-warmwhite/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <span>صفحتنا على فيسبوك</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Store Details Strip: Hours, Payment, Delivery */}
            <div className="reveal reveal-delay-4 mt-6 rounded-2xl bg-warmwhite border border-border p-5 space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <Clock3
                  className="size-4 text-gold mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-foreground/85 leading-relaxed">
                  <span className="font-semibold text-forest">
                    ساعات العمل:
                  </span>{" "}
                  <span>
                    {BUSINESS.hours.weekdays} | {BUSINESS.hours.friday}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard
                  className="size-4 text-gold mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-foreground/85 leading-relaxed">
                  <span className="font-semibold text-forest">طرق الدفع:</span>{" "}
                  <span>{BUSINESS.paymentMethods.join(" • ")}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck
                  className="size-4 text-gold mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-foreground/85 leading-relaxed">
                  <span className="font-semibold text-forest">التوصيل:</span>{" "}
                  <span>
                    {BUSINESS.delivery.madaba} •{" "}
                    {BUSINESS.delivery.governorates}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: map embed + verified pin link */}
          <div className="lg:col-span-6 reveal reveal-delay-2">
            <div className="relative h-full min-h-90 rounded-2xl overflow-hidden border border-border bg-warmwhite">
              <iframe
                title="موقع معرض أيمن للأدوات المنزلية على خرائط Google"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  "معرض أيمن للأدوات المنزلية مادبا شارع العشاق مقابل مطعم الساعة"
                )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="absolute inset-0 size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute top-4 right-4 bg-warmwhite/95 backdrop-blur-sm rounded-xl shadow-md px-4 py-3 max-w-65">
                <p className="font-display text-sm font-bold text-forest">
                  {BUSINESS.arName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {BUSINESS.addressLine}
                </p>
                <a
                  href={BUSINESS.mapsUrl}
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
