import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";
import { localizedAlternates } from "@/lib/site-metadata";
import { LegalPageLayout } from "@/components/legal-page";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/delete-account">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: `${dict.legal.deletion.title} — Nascente`,
    description: dict.legal.deletion.intro,
    alternates: localizedAlternates(locale, "/delete-account"),
    openGraph: { title: `${dict.legal.deletion.title} — Nascente`, description: dict.legal.deletion.intro }
  };
}

export default async function DeleteAccountPage({ params }: PageProps<"/[locale]/delete-account">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return <LegalPageLayout dict={dict} locale={locale} page={dict.legal.deletion} />;
}
