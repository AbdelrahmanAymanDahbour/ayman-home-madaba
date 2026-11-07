"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  // Sticky style change on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section for nav highlighting
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-warmwhite/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(211,183,127,0.4),0_8px_30px_-12px_rgba(32,53,42,0.18)]"
          : "bg-transparent"
      )}
    >
      {/* slim top accent */}
      <div className="h-[3px] w-full bg-gradient-to-l from-forest via-gold to-forest opacity-80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-[68px] sm:h-[78px] items-center justify-between gap-4">
          {/* Logo + brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#home");
            }}
            className="flex items-center gap-3 group"
            aria-label={`${BUSINESS.arName} — ${BUSINESS.enName}`}
          >
            <span
              className={cn(
                "relative grid place-items-center rounded-full overflow-hidden transition-all duration-500",
                "size-11 sm:size-12 ring-1 ring-gold/50",
                scrolled ? "bg-warmwhite" : "bg-warmwhite/80"
              )}
            >
              { }
              <img
                src="/images/logo.png"
                alt="شعار معرض أيمن للأدوات المنزلية"
                className="size-full object-cover"
                width={48}
                height={48}
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={cn(
                  "font-display text-[15px] sm:text-[17px] font-extrabold tracking-tight transition-colors text-forest"
                )}
              >
                {BUSINESS.arName}
              </span>
              <span className="font-serif text-[11px] sm:text-[12px] tracking-[0.22em] text-gold-soft uppercase">
                {BUSINESS.enName}
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={cn(
                  "nav-link text-[15px] font-medium transition-colors",
                  active === link.id
                    ? "is-active text-forest"
                    : "text-charcoal/75 hover:text-forest"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${BUSINESS.phoneIntl}`}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-forest-deep hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warmwhite"
              aria-label={`اتصل بنا على الرقم ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>اتصل بنا</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden grid place-items-center size-11 rounded-full text-forest hover:bg-forest/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="فتح القائمة"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="قائمة التنقل"
        className={cn(
          "lg:hidden fixed inset-0 z-50 transition-all duration-300",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        {/* backdrop */}
        <button
          type="button"
          aria-label="إغلاق القائمة"
          className="absolute inset-0 bg-forest-deep/55 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />

        {/* panel */}
        <div
          className={cn(
            "absolute top-0 inset-x-0 bg-warmwhite shadow-2xl transition-transform duration-400 ease-out",
            open ? "translate-y-0" : "-translate-y-full"
          )}
        >
          <div className="h-[3px] w-full bg-gradient-to-l from-forest via-gold to-forest" />
          <div className="px-5 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-11 rounded-full ring-1 ring-gold/50 overflow-hidden">
                  { }
                  <img
                    src="/images/logo.png"
                    alt=""
                    className="size-full object-cover"
                    width={44}
                    height={44}
                  />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-display text-base font-extrabold text-forest">
                    {BUSINESS.arName}
                  </span>
                  <span className="font-serif text-[10px] tracking-[0.22em] text-gold uppercase">
                    {BUSINESS.enName}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق"
                className="grid place-items-center size-11 rounded-full text-forest hover:bg-forest/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="التنقل في الموبايل"
              className="mt-6 flex flex-col"
            >
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.href);
                  }}
                  className={cn(
                    "flex items-center justify-between border-b border-border/70 py-4 text-lg font-medium transition-colors",
                    active === link.id ? "text-forest" : "text-charcoal/80 hover:text-forest"
                  )}
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  <span>{link.label}</span>
                  <span className="text-gold font-serif text-sm">0{i + 1}</span>
                </a>
              ))}
            </nav>

            <a
              href={`tel:${BUSINESS.phoneIntl}`}
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-base font-semibold text-ivory shadow-sm transition-all hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Phone className="size-5" aria-hidden="true" />
              <span className="ltr-nums">{BUSINESS.phoneDisplay}</span>
            </a>

            <p className="mt-4 text-center text-xs text-muted-foreground leading-relaxed">
              {BUSINESS.addressLine}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
