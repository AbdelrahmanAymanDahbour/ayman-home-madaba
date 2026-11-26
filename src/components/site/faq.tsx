import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getFaqs } from "@/lib/brand";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Faq() {
  const faqs = getFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-warmwhite py-20 sm:py-28 lg:py-32 border-t border-border/60"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="reveal flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-serif text-gold tracking-[0.28em] text-xs uppercase">
              الأسئلة الشائعة
            </span>
          </div>

          <h2
            id="faq-heading"
            className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest leading-tight"
          >
            إجابات سريعة قبل زيارتك أو طلبك
          </h2>

          <p className="reveal reveal-delay-2 mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            أكثر الأسئلة التي تصلنا حول الموقع، ساعات العمل، التوصيل، طرق
            الدفع، وتجهيز قوائم البيت والعرائس.
          </p>
        </div>

        <div className="reveal reveal-delay-2 mt-10 rounded-2xl border border-border bg-card px-5 sm:px-8 py-2 shadow-xs">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-border/80"
              >
                <AccordionTrigger className="py-5 font-display text-base sm:text-lg font-bold text-forest hover:no-underline hover:text-gold transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="reveal reveal-delay-3 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-ivory/60 px-6 py-5">
          <div className="text-center sm:text-right">
            <p className="font-display text-base sm:text-lg font-bold text-forest">
              هل لديك استفسار آخر؟
            </p>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              تواصل معنا مباشرة عبر واتساب وسنسعد بمساعدتك والإجابة على جميع
              أسئلتك.
            </p>
          </div>

          <a
            href={getGeneralWhatsAppUrl(0)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>تواصل معنا عبر واتساب</span>
          </a>
        </div>
      </div>
    </section>
  );
}
