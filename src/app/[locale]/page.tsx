import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { Nav } from "@/components/nav";
import { Landing } from "@/components/landing";
import { localizedAlternates } from "@/lib/site-metadata";
import { Footer } from "@/components/sections";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  return isLocale(locale) ? { alternates: localizedAlternates(locale) } : {};
}

export default async function LandingPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return (
    <>
      <Nav dict={dict} locale={locale} />
      <Landing copy={dict.landing} />
      <Footer dict={dict} locale={locale} />
    </>
  );
}
