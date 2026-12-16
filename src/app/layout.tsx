import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const siteUrl = "https://www.agriprospere.com";

// Locale is resolved from the incoming request before the HTML document is rendered.
export const instant = false;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AGRIPROSPÈRE | Official Website",
    template: "%s | AGRIPROSPÈRE",
  },
  description:
    "Official website of AGRIPROSPÈRE, a multisector company based in Kintélé, Brazzaville, Republic of the Congo. Explore agriculture, production, logistics, real estate, investment and company projects.",
  applicationName: "AGRIPROSPÈRE",
  openGraph: {
    type: "website",
    siteName: "AGRIPROSPÈRE",
    title: "AGRIPROSPÈRE | Official Website",
    description:
      "The official AGRIPROSPÈRE website. Discover the company's agriculture, production, logistics, real-estate, investment and partnership activities.",
    url: siteUrl + "/",
  },
  twitter: {
    card: "summary",
    title: "AGRIPROSPÈRE | Official Website",
    description:
      "The official AGRIPROSPÈRE website. Discover company projects and business activities.",
  },
  icons: { icon: [{ url: "/icon", type: "image/png", sizes: "512x512" }] },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const requestedLocale = requestHeaders.get("x-app-locale");
  const locale = requestedLocale === "en" || requestedLocale === "ar" ? requestedLocale : "fr";

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}
