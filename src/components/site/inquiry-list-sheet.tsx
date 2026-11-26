"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ClipboardList,
  MessageCircle,
  Trash2,
  X,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useInquiryList } from "@/components/site/inquiry-list-provider";
import { BUSINESS } from "@/lib/brand";
import { getInquiryListWhatsAppUrl } from "@/lib/whatsapp";

function formatItemCount(count: number): string {
  if (count === 0) return "فارغة";
  if (count === 1) return "عنصر واحد";
  if (count === 2) return "عنصران";
  if (count <= 10) return `${count} عناصر`;
  return `${count} عنصرًا`;
}

export function InquiryListSheet() {
  const { items, count, isOpen, setIsOpen, removeItem, updateNote, clearList } =
    useInquiryList();
  const [generalNote, setGeneralNote] = useState("");
  const secondaryPhone = BUSINESS.phones[1];

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="left"
        showCloseButton={false}
        dir="rtl"
        className="w-full sm:max-w-md p-0 bg-warmwhite border-r border-border flex flex-col gap-0 max-h-dvh"
      >
        <div className="h-0.75 w-full bg-linear-to-l from-forest via-gold to-forest shrink-0" />

        <SheetHeader className="border-b border-border bg-ivory/50 px-5 py-4 text-right shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <SheetTitle className="font-display text-lg font-extrabold text-forest">
                قائمة الاستفسار وتجهيز البيت
              </SheetTitle>
              <span className="inline-flex items-center rounded-full border border-gold/40 bg-warmwhite px-2.5 py-0.5 text-xs font-semibold text-forest">
                {formatItemCount(count)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="إغلاق قائمة الاستفسار"
              className="grid place-items-center size-9 rounded-full text-forest hover:bg-forest/5 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <SheetDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1">
            أضف الأقسام التي تهمك واكتب ملاحظاتك، ثم أرسل القائمة دفعة واحدة
            عبر واتساب.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col items-center justify-center text-center">
            <span className="grid place-items-center size-14 rounded-full bg-ivory border border-gold/40 text-forest">
              <ClipboardList className="size-6 text-gold" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-bold text-forest">
              قائمتك فارغة حاليًا
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground leading-relaxed">
              سواء كنت تجهّز بيتًا جديدًا أو تبحث عن مستلزمات مطبخ محددة، أضف
              الأقسام التي تهمك هنا لتجمع استفسارك في رسالة واتساب واحدة.
            </p>
            <Link
              href="/#categories"
              onClick={() => setIsOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>تصفّح الأقسام</span>
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-border bg-card p-3.5 shadow-xs"
                  >
                    <div className="flex items-start gap-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={56}
                        height={56}
                        className="size-14 rounded-lg object-cover shrink-0 border border-border/60"
                      />
                      <div className="flex-1 min-w-0">
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="font-display text-sm sm:text-base font-bold text-forest hover:text-gold transition-colors line-clamp-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xs"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.kind === "category" ? "قسم رئيسي" : "منتج"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`إزالة ${item.name} من القائمة`}
                        className="grid place-items-center size-8 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3">
                      <label
                        htmlFor={`inquiry-note-${item.id}`}
                        className="sr-only"
                      >
                        ملاحظة لقسم {item.name}
                      </label>
                      <input
                        id={`inquiry-note-${item.id}`}
                        type="text"
                        value={item.note}
                        onChange={(e) => updateNote(item.id, e.target.value)}
                        maxLength={160}
                        placeholder="مثال: طقم طناجر، قياس معين، ماركة ساميكس…"
                        className="w-full rounded-lg border border-border bg-ivory/40 px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/50 transition-all"
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-t border-border/70">
                <label
                  htmlFor="inquiry-general-note"
                  className="block text-xs font-semibold text-forest mb-1.5"
                >
                  ملاحظة عامة (اختياري)
                </label>
                <input
                  id="inquiry-general-note"
                  type="text"
                  value={generalNote}
                  onChange={(e) => setGeneralNote(e.target.value)}
                  maxLength={240}
                  placeholder="مثال: تجهيز عروس، أو التوصيل داخل مادبا / المحافظات…"
                  className="w-full rounded-lg border border-border bg-ivory/40 px-3 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/50 transition-all"
                />
              </div>
            </div>

            <SheetFooter className="border-t border-border bg-ivory/60 px-5 py-4 gap-2.5 shrink-0">
              <a
                href={getInquiryListWhatsAppUrl(items, generalNote, 0)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>أرسل القائمة عبر واتساب</span>
              </a>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={getInquiryListWhatsAppUrl(items, generalNote, 1)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`إرسال القائمة عبر واتساب للرقم ${secondaryPhone.display}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-warmwhite px-3.5 py-2 text-xs font-semibold text-forest transition-colors hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <MessageCircle
                    className="size-3.5 text-gold shrink-0"
                    aria-hidden="true"
                  />
                  <span>واتساب:</span>
                  <span className="ltr-nums" dir="ltr">
                    {secondaryPhone.display}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    clearList();
                    setGeneralNote("");
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-warmwhite px-3.5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  <span>مسح القائمة</span>
                </button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
