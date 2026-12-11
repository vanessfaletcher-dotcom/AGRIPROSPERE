import { ProductionCatalogue } from "@/components/ProductionCatalogue";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
export default async function ProductionsPage({params}:{params:Promise<{locale:string}>}) {
 const {locale:raw}=await params;
 if(!isLocale(raw)) notFound();
 return <ProductionCatalogue locale={raw as Locale}/>;
}