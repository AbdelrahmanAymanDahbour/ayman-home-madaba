"use client";

import { BookmarkCheck, BookmarkPlus } from "lucide-react";
import {
  categoryToInquiryInput,
  useInquiryList,
} from "@/components/site/inquiry-list-provider";
import type { Category } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function AddToInquiryButton({
  category,
  variant = "default",
  className,
}: Readonly<{
  category: Category;
  variant?: "default" | "compact";
  className?: string;
}>) {
  const { isInList, toggleItem } = useInquiryList();
  const saved = isInList(category.slug);

  const handleClick = () => {
    toggleItem(categoryToInquiryInput(category));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={cn(
        "inline-flex items-center justify-center rounded-full border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        variant === "compact"
          ? "gap-1.5 px-3.5 py-2 text-xs"
          : "gap-2 px-6 py-3 text-sm",
        saved
          ? "border-gold bg-gold/15 text-forest hover:bg-gold/25"
          : "border-forest/20 bg-ivory/70 text-forest hover:border-gold hover:bg-ivory",
        className
      )}
    >
      {saved ? (
        <BookmarkCheck
          className={cn(
            "text-forest shrink-0",
            variant === "compact" ? "size-3.5" : "size-4"
          )}
          aria-hidden="true"
        />
      ) : (
        <BookmarkPlus
          className={cn(
            "text-gold shrink-0",
            variant === "compact" ? "size-3.5" : "size-4"
          )}
          aria-hidden="true"
        />
      )}
      <span>{saved ? "مضاف لقائمتك" : "أضف لقائمة الاستفسار"}</span>
    </button>
  );
}
