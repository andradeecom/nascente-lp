import Link from "next/link";
import { Wordmark } from "./logo";
import { DownloadSimple } from "./phosphor";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function Nav({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <header className="lp-header">
      <div className="lp-header-inner">
        <Link href={`/${locale}`} aria-label="Nascente">
          <Wordmark size={32} />
        </Link>
        <nav className="lp-nav" aria-label={dict.footer.productTitle}>
          <Link href={`/${locale}#recursos`}>{dict.nav.features}</Link>
          <Link href={`/${locale}#temas`}>{dict.nav.themes}</Link>
          <Link href={`/${locale}#perguntas`}>{dict.nav.faq}</Link>
        </nav>
        <nav className="lp-languages" aria-label={dict.landing.languageLabel}>
          {(["pt", "es", "en"] as const).map((lang) => (
            <Link key={lang} href={`/${lang}`} lang={lang} aria-current={lang === locale ? "page" : undefined}>
              {lang.toUpperCase()}
            </Link>
          ))}
        </nav>
        <a className="lp-header-cta" href="https://apps.apple.com/lc/app/nascente-daily-bible-reader/id6792562241">
          <DownloadSimple size={16} />
          {dict.nav.download}
        </a>
      </div>
    </header>
  );
}
