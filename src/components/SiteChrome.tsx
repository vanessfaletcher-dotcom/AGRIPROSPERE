"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { dictionaries, localeNames, type Locale } from "@/lib/i18n";

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="AGRIPROSPÈRE">
      <span className="brand-mark">A</span>
      <span className="brand-text">
        <strong style={inverted ? { color: "white" } : undefined}>AGRIPROSPÈRE</strong>
        <small style={inverted ? { color: "rgba(255,255,255,.6)" } : undefined}>FAIRE GRANDIR L’AFRIQUE</small>
      </span>
    </Link>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const t = dictionaries[locale];

  useEffect(() => {
    const updateScrollState = () => {
      document.documentElement.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  function changeLocale(next: Locale) {
    setOpen(false);
    const parts = pathname.split("/").filter(Boolean);
    const current = parts[0];
    const currentLocale = current === "fr" || current === "en" || current === "ar" ? current : locale;
    const currentSlugs = dictionaries[currentLocale].slugs as readonly string[];
    const nextSlugs = dictionaries[next].slugs as readonly string[];
    if (parts.length > 1) {
      const pageIndex = currentSlugs.indexOf(parts[1]);
      if (pageIndex >= 0) parts[1] = nextSlugs[pageIndex];
    }
    parts[0] = next;
    router.push(`/${parts.join("/")}`);
  }

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Navigation principale">
        <Brand />
        <div className="nav-links">
          {t.nav.map((label, index) => (
            <a key={label} href={`/${locale}/${t.slugs[index]}`} aria-current={pathname === `/${locale}/${t.slugs[index]}` ? "page" : undefined}>{label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <div className="lang">
            <select aria-label="Choisir la langue" value={locale} onChange={(e) => changeLocale(e.target.value as Locale)}>
              {(Object.keys(localeNames) as Locale[]).map((item) => <option key={item} value={item}>{localeNames[item]}</option>)}
            </select>
          </div>
          <a className="cta" href={`/${locale}/${t.slugs[8]}`}>{t.nav[8]}</a>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}><span aria-hidden="true">{open ? "×" : "☰"}</span></button>
        </div>
        {open && (
          <div className="mobile-panel" id="mobile-navigation">
            {t.nav.map((label, index) => (
              <a key={label} href={`/${locale}/${t.slugs[index]}`} aria-current={pathname === `/${locale}/${t.slugs[index]}` ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand inverted />
            <p style={{ maxWidth: 360, marginTop: 22 }}>{t.footerDesc}</p>
          </div>
          <div>
            <h4>{locale === "fr" ? "Navigation" : locale === "en" ? "Navigation" : "التنقل"}</h4>
            {t.nav.slice(1, 5).map((label, i) => <a key={label} href={`/${locale}/${t.slugs[i + 1]}`}>{label}</a>)}
          </div>
          <div>
            <h4>{locale === "fr" ? "Expertises" : locale === "en" ? "Expertise" : "الخبرات"}</h4>
            {t.nav.slice(2, 7).map((label, i) => <a key={label} href={`/${locale}/${t.slugs[i + 2]}`}>{label}</a>)}
          </div>
          <div>
            <h4>{locale === "fr" ? "Contact" : locale === "en" ? "Contact" : "اتصل بنا"}</h4>
            <a href="tel:+15867010681">WhatsApp / Phone: +1 (586) 701-0681</a>
            <a href="https://wa.me/15867010681" target="_blank" rel="noreferrer">Message us on WhatsApp ↗</a>
            <a href="mailto:agriprosperecongoo023@gmail.com">agriprosperecongoo023@gmail.com</a>
            <p>{locale === "fr" ? "Construire l’avenir depuis 2015." : locale === "ar" ? "نبني المستقبل منذ عام 2015." : "Building with purpose since 2015."}</p>
            <p>Kintélé, Brazzaville<br />République du Congo</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AGRIPROSPÈRE</span>
          <span>FAIRE GRANDIR L’AFRIQUE. CONSTRUIRE DEMAIN.</span>
        </div>
      </div>
    </footer>
  );
}
