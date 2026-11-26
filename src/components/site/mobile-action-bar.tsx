"use client";

import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { useInquiryList } from "@/components/site/inquiry-list-provider";
import { BUSINESS } from "@/lib/brand";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function MobileActionBar() {
  const { count, openList } = useInquiryList();

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-warmwhite/95 backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(32,53,42,0.18)]">
      <nav
        aria-label="إجراءات سريعة"
        className="mx-auto max-w-lg grid grid-cols-3 gap-1 px-2 py-1.5"
      >
        <a
          href={getGeneralWhatsAppUrl(0)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل معنا عبر واتساب"
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold text-forest transition-colors hover:bg-ivory active:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <MessageCircle className="size-5 text-gold" aria-hidden="true" />
          <span>واتساب</span>
        </a>

        <a
          href={`tel:${BUSINESS.phoneIntl}`}
          aria-label={`اتصل بنا على الرقم ${BUSINESS.phoneDisplay}`}
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold text-forest transition-colors hover:bg-ivory active:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Phone className="size-5 text-gold" aria-hidden="true" />
          <span>اتصال</span>
        </a>

        <button
          type="button"
          onClick={openList}
          aria-label={
            count > 0
              ? `فتح قائمة الاستفسار، تحتوي على ${count} عناصر`
              : "فتح قائمة الاستفسار"
          }
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold text-forest transition-colors hover:bg-ivory active:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="relative inline-flex">
            <ClipboardList className="size-5 text-forest" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -top-1.5 -left-2.5 grid min-w-4.5 h-4.5 place-items-center rounded-full bg-forest px-1 text-[10px] font-bold leading-none text-ivory ring-2 ring-warmwhite">
                {count}
              </span>
            )}
          </span>
          <span>قائمتك</span>
        </button>
      </nav>
    </div>
  );
}
