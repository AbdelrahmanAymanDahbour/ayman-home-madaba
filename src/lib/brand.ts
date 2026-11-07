// Single source of truth for AYMAN HOME MADABA business data.
// Keep all factual claims here so they remain easy to verify and update.

export const BUSINESS = {
  arName: "معرض أيمن للأدوات المنزلية",
  enName: "AYMAN HOME MADABA",
  tagline: "كل ما يكمّل جمال بيتك",
  owner: "أيمن عبدالله دحبور",
  phoneDisplay: "0776066531",
  phoneIntl: "+962776066531",
  // Google Maps search based on the supplied address — NOT a verified pin.
  // Easy to upgrade to a verified pin once the owner confirms coordinates.
  mapsQuery:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "معرض أيمن للأدوات المنزلية مادبا شارع العشاق سابقًا مقابل مطعم الساعة"
    ),
  addressLine: "مادبا، شارع العشاق سابقًا، مقابل مطعم الساعة.",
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
      "أدوات مائدة من شوك وسكاكين وملاعق وملحقاتها بتصامين عملية وأنيقة.",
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
