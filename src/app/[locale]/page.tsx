import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { Nav } from "@/components/nav";
import { Faq } from "@/components/faq";
import {
  ClosingCta,
  FeatureGrid,
  Footer,
  Hero,
  ReadingFeature,
  Themes,
  ValueProp,
} from "@/components/sections";

export default async function LandingPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <Nav dict={dict} locale={locale} />
      <Hero dict={dict} />
      <ValueProp dict={dict} />
      <ReadingFeature dict={dict} />
      <FeatureGrid dict={dict} />
      <Themes dict={dict} />
      <Faq dict={dict.faq} />
      <ClosingCta dict={dict} />
      <Footer dict={dict} locale={locale} />
    </main>
  );
}
