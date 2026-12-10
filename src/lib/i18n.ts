export type Locale = "fr" | "en" | "ar";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};

export const dictionaries = {
  fr: {
    nav: ["Accueil","À propos","Agriculture","Immobilier","Nos projets","Investissement","Partenariats","Actualités","Contact"],
    slugs: ["","a-propos","agriculture","immobilier","projets","investissement","partenariats","actualites","contact"],
    heroEyebrow: "L’Afrique, au cœur du développement",
    heroTitle: ["Faire grandir l’Afrique,", "bâtir l’avenir."],
    heroCopy: "AGRIPROSPÈRE développe des opportunités dans l’agriculture, l’immobilier et l’investissement stratégique, avec une ambition tournée vers le développement des marchés africains.",
    projects: "Découvrir nos projets",
    partner: "Devenir partenaire",
    vision: "Notre vision du développement",
    divisionsTitle: "Des expertises complémentaires",
    divisionCta: "Découvrir",
    about: "Découvrir le profil",
    footerDesc: "Agriculture, immobilier, investissement et partenariats stratégiques pour contribuer au développement durable des marchés africains.",
  },
  en: {
    nav: ["Home","About","Agriculture","Real estate","Projects","Investment","Partnerships","News","Contact"],
    slugs: ["","about","agriculture","real-estate","projects","investment","partnerships","news","contact"],
    heroEyebrow: "Africa at the heart of development",
    heroTitle: ["Growing Africa,", "building tomorrow."],
    heroCopy: "AGRIPROSPÈRE develops opportunities across agriculture, real estate and strategic investment, with a commitment to Africa’s emerging markets.",
    projects: "Explore our projects",
    partner: "Become a partner",
    vision: "Our vision for development",
    divisionsTitle: "Complementary areas of expertise",
    divisionCta: "Discover",
    about: "Discover our profile",
    footerDesc: "Agriculture, real estate, investment and strategic partnerships contributing to sustainable African market development.",
  },
  ar: {
    nav: ["الرئيسية","من نحن","الزراعة","العقارات","مشاريعنا","الاستثمار","الشراكات","الأخبار","اتصل بنا"],
    slugs: ["","من-نحن","الزراعة","العقارات","المشاريع","الاستثمار","الشراكات","الأخبار","اتصل-بنا"],
    heroEyebrow: "أفريقيا في قلب التنمية",
    heroTitle: ["نُنمّي أفريقيا،", "ونبني الغد."],
    heroCopy: "تطوّر AGRIPROSPÈRE فرصاً في الزراعة والعقارات والاستثمار الاستراتيجي، بهدف دعم نمو الأسواق الأفريقية.",
    projects: "اكتشف مشاريعنا",
    partner: "كن شريكاً",
    vision: "رؤيتنا للتنمية",
    divisionsTitle: "مجالات خبرة متكاملة",
    divisionCta: "اكتشف",
    about: "تعرف على الملف التعريفي",
    footerDesc: "الزراعة والعقارات والاستثمار والشراكات الاستراتيجية لدعم التنمية المستدامة للأسواق الأفريقية.",
  },
} as const;

export function isLocale(value: string): value is Locale {
  return value === "fr" || value === "en" || value === "ar";
}
