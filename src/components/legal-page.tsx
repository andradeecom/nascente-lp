import Link from "next/link";
import { Nav } from "./nav";
import { Footer } from "./sections";
import type { Locale } from "@/i18n/config";
import type { Dictionary, LegalPage } from "@/i18n/types";

export function LegalPageLayout({
  dict,
  locale,
  page
}: {
  dict: Dictionary;
  locale: Locale;
  page: LegalPage;
}) {
  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <Nav dict={dict} locale={locale} />

      <article className="mx-auto max-w-[720px] px-6 pb-24 pt-16 sm:px-8 sm:pt-20">
        <Link
          href={`/${locale}`}
          className="text-[14px] font-medium text-text-secondary transition-colors hover:text-primary"
        >
          ← {dict.legal.backHome}
        </Link>

        <h1 className="mt-6 text-balance font-serif text-[36px] font-semibold leading-[1.1] tracking-[-0.6px] text-text-primary sm:text-[44px]">
          {page.title}
        </h1>
        <p className="mt-3 text-[14px] text-text-tertiary">{page.updated ?? dict.legal.updated}</p>
        <p className="mt-6 text-[17px] leading-[1.65] text-text-secondary">{page.intro}</p>

        <div className="mt-12 flex flex-col gap-10 border-t border-border-warm pt-10">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-[21px] font-semibold leading-[1.2] text-text-primary">
                {section.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {section.body.map((paragraph, i) => (
                  <p key={i} className="text-[16px] leading-[1.65] text-text-secondary">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <Footer dict={dict} locale={locale} />
    </main>
  );
}
