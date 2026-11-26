import Link from "next/link";
import { BUSINESS } from "@/lib/brand";

export default function NotFound() {
  return (
    <div
      dir="rtl"
      lang="ar"
      className="flex min-h-screen flex-col items-center justify-center bg-warmwhite px-6 text-center font-sans"
    >
      <h1 className="mb-2 font-display text-7xl font-bold text-forest">404</h1>
      <h2 className="mb-4 font-display text-2xl font-semibold text-forest">
        الصفحة غير موجودة
      </h2>
      <p className="mb-8 max-w-md text-base text-forest/70">
        عذراً، الصفحة التي تبحث عنها غير متوفرة. يمكنك العودة إلى الصفحة
        الرئيسية لاستعراض منتجات{" "}
        <span className="font-semibold text-gold">
          {BUSINESS.arName}
        </span>
        .
      </p>
      <Link
        href="/"
        className="rounded-lg bg-forest px-8 py-3 text-base font-medium text-ivory transition-colors hover:bg-forest/90"
      >
        العودة إلى الصفحة الرئيسية
      </Link>
    </div>
  );
}

