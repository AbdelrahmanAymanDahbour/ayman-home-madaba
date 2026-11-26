"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Menu, X, Phone, MessageCircle } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useInquiryList } from "@/components/site/inquiry-list-provider";
import { NAV_LINKS, BUSINESS } from "@/lib/brand";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const { count, openList } = useInquiryList();

  const isSolid = scrolled || !isHome;
  let activeId = "";
  if (pathname.startsWith("/categories")) {
    activeId = "categories";
  } else if (isHome) {
    activeId = active;
  }

  // Sticky style change on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section for nav highlighting on homepage
  useEffect(() => {
    if (!isHome) return;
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
  }, [isHome]);

  const handleNavClick =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      setOpen(false);
      if (!isHome) return;
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isSolid
          ? "bg-warmwhite/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(211,183,127,0.4),0_8px_30px_-12px_rgba(32,53,42,0.18)]"
          : "bg-transparent"
      )}
    >
      {/* slim top accent */}
      <div className="h-0.75 w-full bg-linear-to-l from-forest via-gold to-forest opacity-80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-17 sm:h-19.5 items-center justify-between gap-4">
          {/* Logo + brand */}
          <Link
            href="/"
            onClick={handleNavClick("home")}
            className="flex items-center gap-3 group"
            aria-label={`${BUSINESS.arName} — ${BUSINESS.enName}`}
          >
            <span
              className={cn(
                "relative grid place-items-center rounded-full overflow-hidden transition-all duration-500",
                "size-11 sm:size-12 ring-1 ring-gold/50",
                isSolid ? "bg-warmwhite" : "bg-warmwhite/80"
              )}
            >
              <Image
                src="/images/logo.png"
                alt="شعار معرض أيمن للأدوات المنزلية"
                className="size-full object-cover"
                width={48}
                height={48}
                loading="eager"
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
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.id === "home" ? "/" : `/#${link.id}`}
                onClick={handleNavClick(link.id)}
                className={cn(
                  "nav-link text-[15px] font-medium transition-colors",
                  activeId === link.id
                    ? "is-active text-forest"
                    : "text-charcoal/75 hover:text-forest"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openList}
              aria-label={
                count > 0
                  ? `فتح قائمة الاستفسار، تحتوي على ${count} عناصر`
                  : "فتح قائمة الاستفسار"
              }
              className="relative inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-warmwhite/90 size-10 sm:size-auto sm:px-4 sm:py-2.5 text-sm font-semibold text-forest shadow-sm transition-all hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warmwhite"
            >
              <ClipboardList
                className="size-4 text-gold shrink-0"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">قائمتك</span>
              {count > 0 && (
                <span className="absolute -top-1 -left-1 sm:static grid min-w-5 h-5 place-items-center rounded-full bg-forest px-1.5 text-[11px] font-bold leading-none text-ivory">
                  {count}
                </span>
              )}
            </button>

            <a
              href={getGeneralWhatsAppUrl(0)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-forest/20 bg-warmwhite/90 px-4 py-2.5 text-sm font-semibold text-forest shadow-sm transition-all hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warmwhite"
              aria-label="تواصل معنا عبر واتساب"
            >
              <MessageCircle className="size-4 text-gold" aria-hidden="true" />
              <span>واتساب</span>
            </a>

            <a
              href={`tel:${BUSINESS.phoneIntl}`}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-forest-deep hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-warmwhite"
              aria-label={`اتصل بنا على الرقم ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>اتصل بنا</span>
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="lg:hidden grid place-items-center size-11 rounded-full text-forest hover:bg-forest/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label="فتح القائمة"
                >
                  <Menu className="size-6" aria-hidden="true" />
                </button>
              </SheetTrigger>

              <SheetContent
                side="top"
                showCloseButton={false}
                dir="rtl"
                className="lg:hidden p-0 border-b border-border bg-warmwhite shadow-2xl gap-0 max-h-dvh overflow-y-auto"
              >
                <SheetTitle className="sr-only">قائمة التنقل</SheetTitle>
                <SheetDescription className="sr-only">
                  روابط التنقل والتواصل في معرض أيمن للأدوات المنزلية
                </SheetDescription>

                <div className="h-0.75 w-full bg-linear-to-l from-forest via-gold to-forest" />
                <div className="px-5 py-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid place-items-center size-11 rounded-full ring-1 ring-gold/50 overflow-hidden">
                        <Image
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
                      <Link
                        key={link.id}
                        href={link.id === "home" ? "/" : `/#${link.id}`}
                        onClick={handleNavClick(link.id)}
                        className={cn(
                          "flex items-center justify-between border-b border-border/70 py-4 text-lg font-medium transition-colors",
                          activeId === link.id
                            ? "text-forest"
                            : "text-charcoal/80 hover:text-forest"
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="text-gold font-serif text-sm">
                          0{i + 1}
                        </span>
                      </Link>
                    ))}
                  </nav>

                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openList();
                    }}
                    className="mt-5 flex w-full items-center justify-between rounded-full border border-gold/50 bg-ivory/70 px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ClipboardList
                        className="size-4 text-gold"
                        aria-hidden="true"
                      />
                      <span>قائمة الاستفسار وتجهيز البيت</span>
                    </span>
                    <span className="inline-flex min-w-6 h-6 items-center justify-center rounded-full bg-forest px-2 text-xs font-bold text-ivory">
                      {count}
                    </span>
                  </button>

                  <a
                    href={getGeneralWhatsAppUrl(0)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-base font-semibold text-ivory shadow-sm transition-all hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    <span>تواصل عبر واتساب</span>
                  </a>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {BUSINESS.phones.map((phone) => (
                      <a
                        key={phone.intl}
                        href={`tel:${phone.intl}`}
                        className="flex items-center justify-center gap-1.5 rounded-full border border-border bg-ivory/60 px-3 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        aria-label={`اتصل على الرقم ${phone.display}`}
                      >
                        <Phone
                          className="size-4 text-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span className="ltr-nums" dir="ltr">
                          {phone.display}
                        </span>
                      </a>
                    ))}
                  </div>

                  <p className="mt-4 text-center text-xs text-muted-foreground leading-relaxed">
                    {BUSINESS.addressLine}
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
