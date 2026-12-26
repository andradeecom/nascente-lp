import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections";
import { UnsubscribeForm } from "@/components/unsubscribe-form";

export async function generateMetadata({ params }: PageProps<"/[locale]/unsubscribe">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return { title: `${dict.unsubscribe.title} — Nascente`, referrer: "no-referrer", robots: { index: false, follow: false } };
}

export default async function UnsubscribePage({ params, searchParams }: PageProps<"/[locale]/unsubscribe">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const origin = process.env.NASCENTE_API_URL;
  const endpoint = origin && URL.canParse(origin) && new URL(origin).protocol === "https:"
    ? new URL(origin).origin + "/v1/research/unsubscribe"
    : undefined;
  const { u, s } = await searchParams;
  const dict = await getDictionary(locale);

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <Nav dict={dict} locale={locale} />

      <article className="mx-auto max-w-180 px-6 pb-24 pt-16 sm:px-8 sm:pt-20">
        <h1 className="text-balance font-serif text-[36px] font-semibold leading-[1.1] tracking-[-0.6px] text-text-primary sm:text-[44px]">
          {dict.unsubscribe.title}
        </h1>
        <p className="mt-6 text-[17px] leading-[1.65] text-text-secondary">{dict.unsubscribe.intro}</p>
        <UnsubscribeForm
          endpoint={endpoint}
          copy={dict.unsubscribe}
          userId={typeof u === "string" ? u : undefined}
          signature={typeof s === "string" ? s : undefined}
        />
      </article>

      <Footer dict={dict} locale={locale} />
    </main>
  );
}
