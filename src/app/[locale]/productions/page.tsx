import { ProductionCatalogue } from "@/components/ProductionCatalogue";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getFeaturedVideos } from "@/lib/featured-videos";

export default async function ProductionsPage({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{page?:string}>}) {
 const {locale:raw}=await params;
 const query=await searchParams;
 if(!isLocale(raw)) notFound();
 const requestedPage=Number.parseInt(query.page || "1",10);
 const page=Number.isFinite(requestedPage)&&requestedPage>0?requestedPage:1;
 const featuredVideos = await getFeaturedVideos();
 return <ProductionCatalogue locale={raw as Locale} page={page} featuredVideos={featuredVideos.length === 3 ? featuredVideos : undefined}/>;
}