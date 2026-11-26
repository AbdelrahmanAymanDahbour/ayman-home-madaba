"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowLeft, X, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { AddToInquiryButton } from "@/components/site/add-to-inquiry-button";
import { CATEGORIES, type Category } from "@/lib/brand";
import { getCategoryWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Categories() {
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string>("all");
  const [selected, setSelected] = useState<Category | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (activeSlug !== "all" && !q) {
      return CATEGORIES.filter((c) => c.slug === activeSlug);
    }
    if (!q) return CATEGORIES;
    return CATEGORIES.filter((c) => {
      const hay = (c.name + " " + c.shortDesc + " " + c.fullDesc + " " + c.keywords.join(" ")).toLowerCase();
      return hay.includes(q);
    });
  }, [query, activeSlug]);

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="relative bg-warmwhite py-20 sm:py-28 lg:py-32"
    >
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-xl">
            <div className="reveal flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
                أقسامنا
              </span>
            </div>
            <h2
              id="categories-heading"
              className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest leading-tight"
            >
              تشكيلة منظّمة لكل زاوية في بيتك
            </h2>
            <p className="reveal reveal-delay-2 mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              ستة أقسام رئيسية تغطي احتياجات مطبخك ومنزلك — من أدوات الطهي إلى
              أدوات المائدة والتخزين والأجهزة. اختر القسم للاطلاع على وصف موجز.
            </p>
          </div>

          {/* Search */}
          <div className="reveal reveal-delay-3 w-full lg:w-auto">
            <label htmlFor="cat-search" className="sr-only">
              ابحث في الأقسام
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="cat-search"
                type="search"
                inputMode="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveSlug("all");
                }}
                placeholder="ابحث في الأقسام…"
                className="w-full lg:w-80 rounded-full border border-border bg-ivory/40 px-11 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/40 transition-all"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="مسح البحث"
                  className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center size-6 rounded-full text-muted-foreground hover:bg-forest/5 hover:text-forest transition-colors"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter chips */}
        <div className="reveal reveal-delay-4 mt-8 flex flex-wrap items-center gap-2">
          <FilterChip
            label="الكل"
            active={activeSlug === "all" && !query}
            onClick={() => {
              setActiveSlug("all");
              setQuery("");
            }}
          />
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.slug}
              label={c.name}
              active={activeSlug === c.slug}
              onClick={() => {
                setActiveSlug(c.slug);
                setQuery("");
              }}
            />
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 mt-10 sm:mt-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground">
              لا يوجد قسم مطابق لبحثك. جرّب كلمة أخرى أو تصفّح كل الأقسام.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveSlug("all");
              }}
              className="mt-4 inline-flex items-center gap-2 text-forest font-semibold hover:underline underline-offset-4"
            >
              عرض كل الأقسام
            </button>
          </div>
        ) : (
          <ul
            role="list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {filtered.map((cat, i) => (
              <li key={cat.slug}>
                <CategoryCard
                  cat={cat}
                  index={i}
                  onOpen={() => setSelected(cat)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Detail dialog */}
      <CategoryDialog cat={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: Readonly<{
  label: string;
  active: boolean;
  onClick: () => void;
}>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-all border",
        active
          ? "bg-forest text-ivory border-forest shadow-sm"
          : "bg-transparent text-charcoal/70 border-border hover:border-forest/40 hover:text-forest"
      )}
    >
      {label}
    </button>
  );
}

function CategoryCard({
  cat,
  index,
  onOpen,
}: Readonly<{
  cat: Category;
  index: number;
  onOpen: () => void;
}>) {
  return (
    <article
      className={cn(
        "reveal kb-hover group relative overflow-hidden rounded-2xl bg-card border border-border",
        "transition-all duration-500 hover:shadow-[0_24px_50px_-20px_rgba(32,53,42,0.35)] hover:border-gold/40"
      )}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-warmwhite"
        aria-label={`معاينة سريعة لقسم ${cat.name}`}
      >
        <div className="relative aspect-4/3 overflow-hidden bg-forest/5">
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-forest-deep/65 via-forest-deep/5 to-transparent" />
          {/* number badge */}
          <span className="absolute top-4 right-4 grid place-items-center size-9 rounded-full bg-warmwhite/95 text-forest font-serif text-sm shadow-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* name overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="font-display text-xl font-bold text-warmwhite drop-shadow-sm">
              {cat.name}
            </h3>
            <p className="mt-1 text-sm text-ivory/85">{cat.shortDesc}</p>
          </div>
        </div>
      </button>

      <div className="flex flex-col gap-3 p-5">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 sm:line-clamp-2">
          {cat.fullDesc}
        </p>
        <div className="flex items-center justify-between gap-3 pt-1">
          <Link
            href={`/categories/${cat.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
          >
            <span>صفحة القسم</span>
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <button
            type="button"
            onClick={onOpen}
            className="text-xs font-medium text-muted-foreground hover:text-forest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
          >
            معاينة سريعة
          </button>
        </div>
        <div className="border-t border-border/60 pt-3">
          <AddToInquiryButton
            category={cat}
            variant="compact"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}

function CategoryDialog({
  cat,
  onClose,
}: Readonly<{
  cat: Category | null;
  onClose: () => void;
}>) {
  return (
    <Dialog
      open={cat !== null}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      {cat && (
        <DialogContent
          showCloseButton={false}
          dir="rtl"
          className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-0 rounded-2xl border-0 bg-warmwhite shadow-2xl gap-0"
        >
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              sizes="(max-width: 672px) 100vw, 672px"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-forest-deep/70 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="absolute top-4 left-4 grid place-items-center size-10 rounded-full bg-warmwhite/95 text-forest hover:bg-warmwhite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="absolute bottom-4 right-5">
              <DialogTitle className="font-display text-2xl sm:text-3xl font-extrabold text-warmwhite leading-tight">
                {cat.name}
              </DialogTitle>
            </div>
          </div>

          <div className="p-6 sm:p-8 text-right">
            <DialogDescription className="text-base sm:text-lg text-foreground leading-relaxed">
              {cat.fullDesc}
            </DialogDescription>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              للاطلاع على التشكيلة المتوفرة في هذا القسم، يرجى زيارة المعرض في
              مادبا أو التواصل معنا هاتفيًا للاستفسار عن الأصناف المتوفرة
              حاليًا.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={getCategoryWhatsAppUrl(cat.name, 0)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-forest-deep transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>استفسر عبر واتساب عن هذا القسم</span>
              </a>
              <AddToInquiryButton category={cat} />
              <Link
                href={`/categories/${cat.slug}`}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 bg-ivory/60 px-6 py-3 text-sm font-semibold text-forest hover:bg-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>عرض صفحة القسم الكاملة</span>
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-forest hover:bg-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                إغلاق
              </button>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
