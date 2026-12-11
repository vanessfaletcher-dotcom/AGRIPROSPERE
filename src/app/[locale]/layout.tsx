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
      fr: "AGRIPROSPÈRE — Agriculture, Immobilier & Investissement",
      en: "AGRIPROSPÈRE — Agriculture, Real Estate & Investment",
      ar: "AGRIPROSPÈRE — الزراعة والعقارات والاستثمار",
    };
    return {
      title: titles[locale],
      description: titles[locale],
      alternates: { languages: { fr: "/fr", en: "/en", ar: "/ar" } },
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
    <div className="site-shell" dir={locale === "ar" ? "rtl" : "ltr"}>
      <DocumentLocale />
      <Header locale={locale} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
