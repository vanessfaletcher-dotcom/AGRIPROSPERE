import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/SiteChrome";
import { DocumentLocale } from "@/components/DocumentLocale";
import { isLocale, type Locale } from "@/lib/i18n";

// This locale shell reads route params and synchronizes the document language.
export const instant = false;

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return params.then(({ locale }) => {
    if (!isLocale(locale)) return { title: "AGRIPROSPÈRE" };
    const titles: Record<Locale, string> = {
      fr: "AGRIPROSPÈRE — Agriculture, immobilier et projets",
      en: "AGRIPROSPÈRE — Agriculture, real estate and company projects",
      ar: "AGRIPROSPÈRE — الزراعة والعقارات ومشاريع الشركة",
    };
    const descriptions: Record<Locale, string> = {
      fr: "Découvrez AGRIPROSPÈRE, entreprise multisectorielle basée à Kintélé, Brazzaville, en République du Congo : agriculture, production, logistique, immobilier et investissement.",
      en: "Discover AGRIPROSPÈRE, a multisector company based in Kintélé, Brazzaville, Republic of the Congo, active in agriculture, production, logistics, real estate and investment.",
      ar: "اكتشفوا AGRIPROSPÈRE، الشركة متعددة القطاعات ومقرها كينتيلي، برازافيل، جمهورية الكونغو، وتنشط في الزراعة والإنتاج والخدمات اللوجستية والعقارات والاستثمار.",
    };
    const ogLocale: Record<Locale, string> = { fr: "fr_FR", en: "en_US", ar: "ar" };
    return {
      title: { default: titles[locale], template: "%s | AGRIPROSPÈRE" },
      description: descriptions[locale],
      openGraph: {
        type: "website",
        siteName: "AGRIPROSPÈRE",
        locale: ogLocale[locale],
        title: titles[locale],
        description: descriptions[locale],
      },
    };
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <div className="site-shell" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <DocumentLocale />
      <Header locale={locale} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
