"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const supportedLocales = ["fr", "en", "ar"] as const;

export function DocumentLocale() {
  const pathname = usePathname();

  useEffect(() => {
    const locale = pathname.split("/").filter(Boolean)[0];
    if (!supportedLocales.includes(locale as (typeof supportedLocales)[number])) return;

    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [pathname]);

  return null;
}
