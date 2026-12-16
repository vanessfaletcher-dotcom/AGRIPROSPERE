import { ProductionCatalogue } from "@/components/ProductionCatalogue";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ page?: string }> }): Promise<Metadata> {
 const { locale: raw } = await params;
 if (!isLocale(raw)) return { title: "AGRIPROSPÈRE" };
 const query = await searchParams;
 const requestedPage = Number.parseInt(query.page || "1", 10);
 const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
 const titles = {
  fr: "Catalogue des productions agricoles",
  en: "Agricultural production catalogue",
  ar: "دليل الإنتاج الزراعي",
 } as const;
 const descriptions = {
  fr: "Explorez le catalogue des filières agricoles et des productions présentées par AGRIPROSPÈRE.",
  en: "Explore the agricultural production catalogue and crop categories presented by AGRIPROSPÈRE.",
  ar: "استكشفوا دليل المحاصيل والقطاعات الإنتاجية الزراعية التي تعرضها AGRIPROSPÈRE.",
 } as const;
 const canonical = `/${raw}/productions${page > 1 ? `?page=${page}` : ""}`;
 const languages = Object.fromEntries((["fr", "en", "ar"] as const).map((language) => [
  language, `/${language}/productions${page > 1 ? `?page=${page}` : ""}`,
 ]));
 return {
  title: titles[raw],
  description: descriptions[raw],
  alternates: { canonical, languages: { ...languages, "x-default": languages.en } },
  openGraph: { type: "website", siteName: "AGRIPROSPÈRE", title: titles[raw], description: descriptions[raw], url: canonical },
 };
}

export default async function ProductionsPage({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{page?:string}>}) {
 const {locale:raw}=await params;
 const query=await searchParams;
 if(!isLocale(raw)) notFound();
 const requestedPage=Number.parseInt(query.page || "1",10);
 const page=Number.isFinite(requestedPage)&&requestedPage>0?requestedPage:1;
 return <ProductionCatalogue locale={raw as Locale} page={page}/>;
}