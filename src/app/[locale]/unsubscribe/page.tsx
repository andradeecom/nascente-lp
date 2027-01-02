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
  return {
    title: `${dict.unsubscribe.title} — Nascente`,
    referrer: "no-referrer",
    robots: { index: false, follow: false }
  };
}

export default async function UnsubscribePage({ params, searchParams }: PageProps<"/[locale]/unsubscribe">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const origin = process.env.NASCENTE_API_URL;
  const endpoint =
    origin && URL.canParse(origin) && new URL(origin).protocol === "https:"
      ? new URL(origin).origin + "/v1/research/unsubscribe"
      : undefined;
  const { u, s } = await searchParams;
  const dict = await getDictionary(locale);

  return (
    <>
      <Nav dict={dict} locale={locale} />
      <main id="main-content" className="lp-document">
        <article>
          <h1>{dict.unsubscribe.title}</h1>
          <p className="lp-document-intro">{dict.unsubscribe.intro}</p>
          <UnsubscribeForm
            endpoint={endpoint}
            copy={dict.unsubscribe}
            userId={typeof u === "string" ? u : undefined}
            signature={typeof s === "string" ? s : undefined}
          />
        </article>
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  );
}
