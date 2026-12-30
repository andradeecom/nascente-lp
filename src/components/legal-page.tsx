import Link from "next/link";
import { Nav } from "./nav";
import { Footer } from "./sections";
import type { Locale } from "@/i18n/config";
import type { Dictionary, LegalPage } from "@/i18n/types";

export function LegalPageLayout({ dict, locale, page }: { dict: Dictionary; locale: Locale; page: LegalPage }) {
  return (
    <>
      <Nav dict={dict} locale={locale} />
      <main id="main-content" className="lp-document">
        <article>
          <Link className="lp-back" href={`/${locale}`}>
            ← {dict.legal.backHome}
          </Link>
          <h1>{page.title}</h1>
          <p className="lp-document-date">{page.updated ?? dict.legal.updated}</p>
          <p className="lp-document-intro">{page.intro}</p>
          <div className="lp-document-sections">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  );
}
