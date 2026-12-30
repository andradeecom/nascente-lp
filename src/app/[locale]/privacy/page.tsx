import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";
import { localizedAlternates } from "@/lib/site-metadata";
import { LegalPageLayout } from "@/components/legal-page";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: `${dict.legal.privacy.title} — Nascente`,
    description: dict.legal.privacy.intro,
    alternates: localizedAlternates(locale, "/privacy"),
    openGraph: { title: `${dict.legal.privacy.title} — Nascente`, description: dict.legal.privacy.intro }
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return <LegalPageLayout dict={dict} locale={locale} page={dict.legal.privacy} />;
}
