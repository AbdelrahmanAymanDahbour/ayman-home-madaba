"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { CATEGORIES } from "@/lib/brand";

export function Showcase() {
  // Editorial mosaic: alternating tiles. Uses category imagery as confirmed-category visuals.
  const tiles = [
    { cat: CATEGORIES[0], span: "lg:col-span-2 lg:row-span-2", tall: true },
    { cat: CATEGORIES[2], span: "", tall: false },
    { cat: CATEGORIES[3], span: "", tall: false },
    { cat: CATEGORIES[1], span: "lg:col-span-2", tall: false },
    { cat: CATEGORIES[5], span: "", tall: false },
    { cat: CATEGORIES[4], span: "", tall: false },
  ];

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative bg-forest text-warmwhite py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* decorative texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #D3B77F 1px, transparent 1px), radial-gradient(circle at 80% 60%, #D3B77F 1px, transparent 1px)",
          backgroundSize: "60px 60px, 90px 90px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="reveal flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
              تشكيلتنا
            </span>
          </div>
          <h2
            id="showcase-heading"
            className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-warmwhite leading-tight"
          >
            تفاصيل صغيرة تصنع فرقًا في بيتك
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-base sm:text-lg text-ivory/75 leading-relaxed">
            مجموعة منتقاة من الأقسام التي نقدّمها — صور توضيحية تعكس روح كل
            قسم. للاطلاع على التشكيلة الفعلية، تفضل بزيارة المعرض في مادبا.
          </p>
        </div>

        {/* Mosaic */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 auto-rows-45 sm:auto-rows-55 lg:auto-rows-60 gap-3 sm:gap-4">
          {tiles.map((tile, i) => (
            <article
              key={tile.cat.slug + i}
              className={`reveal kb-hover group relative overflow-hidden rounded-xl ${tile.span}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <Image
                src={tile.cat.image}
                alt={tile.cat.name}
                fill
                sizes={
                  tile.span.includes("lg:col-span-2")
                    ? "50vw"
                    : "(max-width: 1024px) 50vw, 25vw"
                }
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest-deep/85 via-forest-deep/15 to-transparent transition-opacity duration-500 group-hover:from-forest-deep/95" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                  <span className="font-serif text-gold text-[10px] sm:text-xs tracking-[0.28em] uppercase block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-base sm:text-lg lg:text-xl font-bold text-warmwhite">
                    {tile.cat.name}
                  </h3>
                  <p className="hidden sm:block mt-1 text-xs text-ivory/70 max-h-0 group-hover:max-h-12 overflow-hidden transition-all duration-500">
                    {tile.cat.shortDesc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Note */}
        <p className="reveal mt-10 text-sm text-ivory/55 leading-relaxed max-w-3xl">
          الصور أعلاه توضيحية وتعكس الفئة العامة لكل قسم، ولا تمثّل صورًا فعلية
          لرفوف المعرض أو المنتجات المتوفرة حاليًا. التشكيلة الدقيقة متوفرة
          لدينا في المعرض.
        </p>

        <div className="reveal reveal-delay-2 mt-8">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2.5 rounded-full border border-gold/50 px-7 py-3 text-sm font-semibold text-gold hover:bg-gold hover:text-forest-deep transition-all"
          >
            <span>زيارة المعرض في مادبا</span>
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
