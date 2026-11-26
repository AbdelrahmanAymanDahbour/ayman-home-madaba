import { BUSINESS } from "@/lib/brand";

export function buildWhatsAppUrl(
  message: string,
  phoneIndex: 0 | 1 = 0
): string {
  const phone = BUSINESS.phones[phoneIndex];
  return `https://wa.me/${phone.waNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(phoneIndex: 0 | 1 = 0): string {
  return buildWhatsAppUrl(
    `مرحبًا، أرغب بالاستفسار عن المنتجات المتوفرة في ${BUSINESS.arName}.`,
    phoneIndex
  );
}

export function getCategoryWhatsAppUrl(
  categoryName: string,
  phoneIndex: 0 | 1 = 0
): string {
  return buildWhatsAppUrl(
    `مرحبًا، أرغب بالاستفسار عن المنتجات المتوفرة في قسم «${categoryName}» في ${BUSINESS.arName}.`,
    phoneIndex
  );
}

export type InquiryWhatsAppItem = Readonly<{
  name: string;
  note?: string;
}>;

export function getInquiryListWhatsAppUrl(
  items: readonly InquiryWhatsAppItem[],
  generalNote?: string,
  phoneIndex: 0 | 1 = 0
): string {
  if (items.length === 0) {
    return getGeneralWhatsAppUrl(phoneIndex);
  }

  const lines: string[] = [
    `مرحبًا، أرغب بالاستفسار عن القائمة التالية من ${BUSINESS.arName}:`,
    "",
  ];

  items.forEach((item, index) => {
    const trimmedNote = item.note?.trim();
    const itemLine = trimmedNote
      ? `${index + 1}. ${item.name} — ملاحظة: ${trimmedNote}`
      : `${index + 1}. ${item.name}`;
    lines.push(itemLine);
  });

  const trimmedGeneralNote = generalNote?.trim();
  if (trimmedGeneralNote) {
    lines.push("", `ملاحظة عامة: ${trimmedGeneralNote}`);
  }

  lines.push(
    "",
    "يرجى تزويدي بالتفاصيل والخيارات المتوفرة حاليًا مع الأسعار إن أمكن، وشكرًا لكم."
  );

  return buildWhatsAppUrl(lines.join("\n"), phoneIndex);
}
