// Single source of truth for AYMAN HOME MADABA business data.
// Keep all factual claims here so they remain easy to verify and update.

export type FeaturedBrandLogo = Readonly<{
  src: string;
  width: number;
  height: number;
  unoptimized?: boolean;
  blendMultiply?: boolean;
}>;

export type FeaturedBrand = Readonly<{
  ar: string;
  en: string;
  logo?: FeaturedBrandLogo;
}>;

const FEATURED_BRANDS: readonly FeaturedBrand[] = [
  {
    ar: "ساميكس",
    en: "SAMIX",
    logo: {
      src: "/images/brands/samix.png",
      width: 144,
      height: 50,
    },
  },
  {
    ar: "كاسترو",
    en: "Castro",
    logo: {
      src: "/images/brands/castro.jpg",
      width: 200,
      height: 48,
      blendMultiply: true,
    },
  },
  {
    ar: "الأصيل",
    en: "Al-Aseel",
    logo: {
      src: "/images/brands/al-aseel.svg",
      width: 56,
      height: 48,
      unoptimized: true,
    },
  },
];

export const BUSINESS = {
  arName: "معرض أيمن للأدوات المنزلية",
  enName: "AYMAN HOME MADABA",
  tagline: "كل ما يكمّل جمال بيتك",
  owner: "أيمن عبدالله دحبور",
  foundedYear: 2000,
  foundedLabel: "منذ عام 2000",
  phoneDisplay: "0776066531",
  phoneIntl: "+962776066531",
  phones: [
    {
      label: "الرقم الرئيسي",
      display: "0776066531",
      intl: "+962776066531",
      waNumber: "962776066531",
    },
    {
      label: "الرقم الثاني",
      display: "0785218113",
      intl: "+962785218113",
      waNumber: "962785218113",
    },
  ],
  mapsUrl: "https://maps.app.goo.gl/1ZJJmpADzyDtphTe7",
  social: {
    facebook: "https://www.facebook.com/share/1Lsk4WeLeN/",
  },
  addressLine: "مادبا، شارع العشاق سابقًا، مقابل مطعم الساعة.",
  hours: {
    weekdays: "السبت – الخميس: 10:00 صباحًا – 8:00 مساءً",
    weekdaysShort: "السبت – الخميس: 10:00 ص – 8:00 م",
    friday: "الجمعة: مغلق",
    opens: "10:00",
    closes: "20:00",
  },
  paymentMethods: ["كاش", "كليك (CliQ)", "فيزا (Visa)"],
  delivery: {
    madaba: "داخل مادبا: من 1 إلى 3 دنانير حسب المنطقة والطلب",
    governorates: "باقي المحافظات: 5 دنانير",
  },
  featuredBrands: FEATURED_BRANDS,
  description:
    "معرض أيمن للأدوات المنزلية هو معرض متخصص في بيع الأدوات والمستلزمات المنزلية، ويقدّم تشكيلة متنوعة من مستلزمات المطبخ والمنزل، تشمل الطناجر والمقالي والصحون والكاسات وأدوات المائدة وأدوات التخزين والأجهزة المنزلية وغيرها. نسعى إلى توفير خيارات متنوعة تجمع بين الجودة والأناقة والعملية، لتلبية احتياجات كل بيت.",
  shortDescription:
    "معرض متخصص في الأدوات والمستلزمات المنزلية ومستلزمات المطبخ في مادبا — خيارات متنوعة تجمع بين الجودة والأناقة والعملية.",
  values: ["الأناقة", "الجودة", "التنوع", "الثقة"],
  brandValuesLong: "الأناقة • الجودة • التنوع • الثقة",
} as const;

export const NAV_LINKS = [
  { id: "home", label: "الرئيسية", href: "#home" },
  { id: "categories", label: "أقسامنا", href: "#categories" },
  { id: "showcase", label: "تشكيلتنا", href: "#showcase" },
  { id: "about", label: "عن المعرض", href: "#about" },
  { id: "contact", label: "تواصل معنا", href: "#contact" },
] as const;

export type Category = {
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  keywords: string[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "pots-pans",
    name: "الطناجر والمقالي",
    shortDesc: "أواني الطهي العملية",
    fullDesc:
      "تشكيلة من الطناجر والمقالي بأحجام ومواد متنوعة تناسب مختلف أنواع الطهي.",
    image: "/images/cat-pots.jpg",
    keywords: ["طناجر", "مقالي", "أواني", "طهي", "pots", "pans"],
  },
  {
    slug: "plates-glasses",
    name: "الصحون والكاسات",
    shortDesc: "ما يجمّل مائدتك",
    fullDesc:
      "صحون وكاسات بتصاميم وألوان متنوعة تضيف لمسة أنيقة إلى طاولة الطعام.",
    image: "/images/cat-plates.jpg",
    keywords: ["صحون", "كاسات", "أطباق", "كؤوس", "plates", "glasses"],
  },
  {
    slug: "tableware",
    name: "أدوات المائدة",
    shortDesc: "تفاصيل تكمّل التقديم",
    fullDesc:
      "أدوات مائدة من شوك وسكاكين وملاعق وملحقاتها بتصاميم عملية وأنيقة.",
    image: "/images/cat-cutlery.jpg",
    keywords: ["أدوات", "مائدة", "شوك", "سكاكين", "ملاعق", "cutlery", "tableware"],
  },
  {
    slug: "storage",
    name: "أدوات التخزين والتنظيم",
    shortDesc: "نظام يريح مطبخك",
    fullDesc:
      "حلول تخزين وتنظيم تحافظ على طزاجة الأطعمة وترتيب مطبخك في آنٍ واحد.",
    image: "/images/cat-storage.jpg",
    keywords: ["تخزين", "تنظيم", "برطمانات", "علب", "storage", "organization"],
  },
  {
    slug: "appliances",
    name: "الأجهزة المنزلية",
    shortDesc: "أجهزة تيسّر يومك",
    fullDesc:
      "تشكيلة من الأجهزة المنزلية والمطبخية العملية التي تواكب احتياجات البيت.",
    image: "/images/cat-appliances.jpg",
    keywords: ["أجهزة", "منزلية", "مطبخ", "خلاط", "محضر", "appliances"],
  },
  {
    slug: "kitchen-tools",
    name: "مستلزمات وأدوات المطبخ",
    shortDesc: "أدوات تكتمل بها عدّتك",
    fullDesc:
      "مستلزمات وأدوات المطبخ اليومية التي تسهّل التحضير والطهي والتقديم.",
    image: "/images/cat-tools.jpg",
    keywords: ["مستلزمات", "أدوات", "مطبخ", "ملاعق", "خفّاقة", "tools", "utensils"],
  },
];

export function getCategories(): readonly Category[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getOtherCategories(slug: string): Category[] {
  return CATEGORIES.filter((category) => category.slug !== slug);
}

export type FaqItem = Readonly<{
  id: string;
  question: string;
  answer: string;
}>;

export const FAQS: readonly FaqItem[] = [
  {
    id: "location-hours",
    question: "أين يقع معرض أيمن للأدوات المنزلية وما هي ساعات العمل؟",
    answer: `يقع ${BUSINESS.arName} في ${BUSINESS.addressLine} نستقبل زبائننا ${BUSINESS.hours.weekdays}، ويوم ${BUSINESS.hours.friday}. كما يمكنكم الوصول بسهولة عبر الموقع المؤكّد على خرائط Google.`,
  },
  {
    id: "delivery",
    question: "هل تتوفر خدمة التوصيل داخل مادبا وباقي المحافظات؟",
    answer: `نعم، تتوفر خدمة التوصيل: ${BUSINESS.delivery.madaba}، و${BUSINESS.delivery.governorates}. للتنسيق وتأكيد الطلب يسعدنا تواصلكم عبر واتساب أو الهاتف على ${BUSINESS.phones[0].display} أو ${BUSINESS.phones[1].display}.`,
  },
  {
    id: "payment",
    question: "ما هي طرق الدفع المتاحة في المعرض؟",
    answer: `نوفّر خيارات دفع متنوعة لتسهيل الشراء، وتشمل: ${BUSINESS.paymentMethods.join("، ")}.`,
  },
  {
    id: "inquiry-list",
    question: "كيف أستفسر عن عدة أقسام أو أجهّز قائمة للبيت والعرائس؟",
    answer: `يمكنكم إضافة الأقسام التي تهمكم إلى «قائمة الاستفسار وتجهيز البيت» وكتابة ملاحظاتكم لكل قسم، ثم إرسال القائمة كاملة دفعة واحدة عبر واتساب على ${BUSINESS.phones[0].display} أو ${BUSINESS.phones[1].display} لنزوّدكم بالتفاصيل والخيارات المتوفرة.`,
  },
  {
    id: "categories",
    question: "ما هي الأقسام الرئيسية المتوفرة في المعرض؟",
    answer: `يضم المعرض ستة أقسام رئيسية تغطي مستلزمات المطبخ والمنزل: ${CATEGORIES.map((c) => c.name).join("، ")}.`,
  },
  {
    id: "brands-heritage",
    question: "ما هي أبرز العلامات التجارية المتوفرة ومنذ متى يعمل المعرض؟",
    answer: `نخدم زبائننا في مادبا والأردن ${BUSINESS.foundedLabel} بخبرة تمتد لأكثر من 25 عامًا، ومن أبرز العلامات التجارية المتوفرة لدينا: ${BUSINESS.featuredBrands.map((b) => `${b.ar} (${b.en})`).join("، ")}.`,
  },
];

export function getFaqs(): readonly FaqItem[] {
  return FAQS;
}
