"use client";

import Link from "next/link";
import { BUSINESS } from "@/lib/brand";

export default function AppError({
  retry,
}: Readonly<{
  retry: () => void;
}>) {
  return (
    <div
      dir="rtl"
      lang="ar"
      className="flex min-h-screen flex-col items-center justify-center bg-warmwhite px-6 text-center font-sans"
    >
      <h1 className="mb-4 font-display text-3xl font-bold text-forest">
        حدث خطأ غير متوقع
      </h1>
      <p className="mb-8 max-w-md text-base text-forest/70">
        عذراً، حدث خلل مؤقت أثناء تحميل الصفحة. يمكنك إعادة المحاولة أو العودة
        إلى الصفحة الرئيسية في{" "}
        <span className="font-semibold text-gold">{BUSINESS.arName}</span>.
      </p>
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-lg bg-forest px-8 py-3 text-base font-medium text-ivory transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          إعادة المحاولة
        </button>
        <Link
          href="/"
          className="rounded-lg border border-border px-8 py-3 text-base font-medium text-forest transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
}
