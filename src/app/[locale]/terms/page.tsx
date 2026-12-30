import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";
import { localizedAlternates } from "@/lib/site-metadata";
import { LegalPageLayout } from "@/components/legal-page";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: `${dict.legal.terms.title} — Nascente`,
    description: dict.legal.terms.intro,
    alternates: localizedAlternates(locale, "/terms"),
    openGraph: { title: `${dict.legal.terms.title} — Nascente`, description: dict.legal.terms.intro }
  };
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return <LegalPageLayout dict={dict} locale={locale} page={dict.legal.terms} />;
}
