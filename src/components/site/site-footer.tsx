"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MapPin, ArrowUp, MessageCircle, Clock3 } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/brand";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const year = new Date().getFullYear();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const handleNavClick =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!isHome) return;
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    };

  return (
    <footer className="relative bg-forest-deep text-warmwhite">
      <div className="h-0.75 w-full bg-linear-to-l from-forest via-gold to-forest" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center size-12 rounded-full overflow-hidden ring-1 ring-gold/50 bg-warmwhite">
                <Image
                  src="/images/logo.png"
                  alt=""
                  className="size-full object-cover"
                  width={48}
                  height={48}
                />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-extrabold">
                  {BUSINESS.arName}
                </span>
                <span className="font-serif text-[11px] tracking-[0.22em] text-gold-soft uppercase">
                  {BUSINESS.enName}
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm text-ivory/70 leading-relaxed max-w-md">
              {BUSINESS.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {BUSINESS.values.map((v) => (
                <span
                  key={v}
                  className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold-soft"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav
            aria-label="روابط الفوتر"
            className="md:col-span-3 md:col-start-7"
          >
            <h2 className="font-serif text-gold text-[11px] tracking-[0.24em] uppercase">
              روابط سريعة
            </h2>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <Link
                    href={l.id === "home" ? "/" : `/#${l.id}`}
                    onClick={handleNavClick(l.id)}
                    className="text-sm text-ivory/80 hover:text-gold transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="h-px w-4 bg-gold/40 group-hover:w-6 transition-all" />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-4">
            <h2 className="font-serif text-gold text-[11px] tracking-[0.24em] uppercase">
              تواصل معنا
            </h2>
            <ul className="mt-4 space-y-4">
              <li>
                <div className="flex items-start gap-3">
                  <Phone
                    className="size-4 text-gold mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="text-[11px] text-ivory/55">الهاتف</span>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                      {BUSINESS.phones.map((phone) => (
                        <a
                          key={phone.intl}
                          href={`tel:${phone.intl}`}
                          className="font-display text-base font-semibold text-warmwhite ltr-nums hover:text-gold transition-colors"
                          dir="ltr"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <a
                  href={getGeneralWhatsAppUrl(0)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-gold hover:text-gold-soft transition-colors"
                >
                  <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                  <span>تواصل معنا عبر واتساب</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <Clock3
                    className="size-4 text-gold mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs text-ivory/80 leading-relaxed">
                    {BUSINESS.hours.weekdaysShort} • {BUSINESS.hours.friday}
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="size-4 text-gold mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="flex flex-col">
                    <span className="text-[11px] text-ivory/55">العنوان</span>
                    <span className="text-sm text-warmwhite/90 leading-relaxed">
                      {BUSINESS.addressLine}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={BUSINESS.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-gold hover:text-gold-soft transition-colors inline-flex items-center gap-1"
                      >
                        <span>افتح الخريطة</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={BUSINESS.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-ivory/80 hover:text-gold transition-colors inline-flex items-center gap-1"
                      >
                        <span>صفحتنا على فيسبوك</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </span>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-warmwhite/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/60 text-center sm:text-right">
            © {year} {BUSINESS.arName} — {BUSINESS.enName}. جميع الحقوق محفوظة.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-forest-deep transition-all"
            aria-label="العودة إلى الأعلى"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <span>إلى الأعلى</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
