import { StoreButtons } from "./store-buttons";
import { PhoneFrame } from "./phone-frame";
import { FeatureGlyph, InstagramGlyph, XGlyph } from "./icons";
import { Wordmark } from "./logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary, LegalPageKey } from "@/i18n/types";

const RAYS_MASK = "radial-gradient(circle, transparent 118px, #000 150px, transparent 230px)";

export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="baixar"
      className="relative overflow-hidden"
      style={{
        background: "radial-gradient(120% 90% at 78% 12%, #F1F4EE 0%, #F0EEE7 46%, #E9E6DE 100%)"
      }}
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-6 pb-[104px] pt-[72px] sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:pt-[92px]">
        <div className="relative z-2">
          <p className="text-[12px] font-bold uppercase tracking-[2.6px] text-primary">{dict.hero.eyebrow}</p>
          <h1 className="mt-[22px] text-balance font-serif text-[42px] font-semibold leading-[1.04] tracking-[-1.2px] text-text-primary sm:text-[54px] lg:text-[62px]">
            {dict.hero.title}
          </h1>
          <p className="mt-6 max-w-[498px] text-[18px] leading-[1.6] text-text-secondary sm:text-[19px]">
            {dict.hero.subtitle}
          </p>
          <div className="mt-[34px] justify-self-start">
            <StoreButtons hero={dict.hero} center />
          </div>
          {/* TODO: Implement rating when we have it */}
          {/* <div className="mt-[26px] flex items-center gap-2.5">
            <span className="text-[16px] tracking-[1px] text-star">★★★★★</span>
            <span className="text-[14px] text-text-secondary">{dict.hero.rating}</span>
          </div> */}
        </div>

        <div className="relative flex justify-center">
          <div
            className="ns-rays pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "repeating-conic-gradient(from 0deg, rgba(74,108,79,.10) 0deg 2.2deg, rgba(74,108,79,0) 2.2deg 18deg)",
              WebkitMaskImage: RAYS_MASK,
              maskImage: RAYS_MASK
            }}
          />
          <div className="ns-float relative z-2">
            <PhoneFrame src="/images/phone-home.webp" alt="Home" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValueProp({ dict }: { dict: Dictionary }) {
  return (
    <section id="recursos" className="mx-auto max-w-[1180px] px-6 pb-3 pt-[110px] text-center sm:px-8">
      <p className="text-[12px] font-bold uppercase tracking-[2.6px] text-primary">{dict.valueProp.eyebrow}</p>
      <h2 className="mx-auto mt-[18px] max-w-[640px] text-balance font-serif text-[34px] font-semibold leading-[1.1] tracking-[-0.6px] text-text-primary sm:text-[44px]">
        {dict.valueProp.title}
      </h2>
      <p className="mx-auto mt-5 max-w-[520px] text-[18px] leading-[1.6] text-text-secondary">{dict.valueProp.body}</p>
    </section>
  );
}

export function ReadingFeature({ dict }: { dict: Dictionary }) {
  return (
    <section className="mx-auto grid max-w-[1180px] items-center justify-center gap-12 px-6 py-[72px] sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-[60px]">
      <div
        className="flex justify-center rounded-[32px] p-9"
        style={{
          background: "radial-gradient(120% 100% at 30% 20%, #F4F1EA, #ECE9E1)"
        }}
      >
        <PhoneFrame src="/images/phone-reader.webp" alt={dict.reading.eyebrow} width={300} />
      </div>
      <div className="text-center sm:text-left px-4">
        <p className="text-[12px] font-bold uppercase tracking-[2.4px] text-primary">{dict.reading.eyebrow}</p>
        <h3 className="mt-4 font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.5px] text-text-primary sm:text-[38px]">
          {dict.reading.title}
        </h3>
        <p className="mt-[18px] max-w-[460px] text-[18px] leading-[1.65] text-text-secondary">{dict.reading.body}</p>
        <div className="mt-[26px] flex flex-wrap gap-2.5 justify-center sm:justify-start">
          {dict.reading.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[11px] bg-accent-tint px-[15px] py-[9px] text-[14px] font-semibold text-[#3A5740]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({ dict }: { dict: Dictionary }) {
  return (
    <section className="mx-auto grid max-w-[1180px] gap-[22px] px-6 pb-6 pt-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
      {dict.features.map((feature) => (
        <div key={feature.title} className="rounded-[20px] border border-border-warm bg-surface px-7 py-[30px]">
          <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-accent text-primary">
            <FeatureGlyph name={feature.icon} width={24} height={24} />
          </div>
          <h3 className="mt-5 text-[19px] font-semibold text-text-primary">{feature.title}</h3>
          <p className="mt-[9px] text-[15px] leading-[1.55] text-text-secondary">{feature.body}</p>
        </div>
      ))}
    </section>
  );
}

export function Themes({ dict }: { dict: Dictionary }) {
  const t = dict.themes;
  const cards = [
    {
      label: t.light,
      bg: "#FFFFFF",
      fg: "#1A1A1A",
      ref: "#9E9E9E",
      num: "#4A6C4F",
      border: "border-border-warm",
      footBorder: "#F0EEE9"
    },
    {
      label: t.sepia,
      bg: "#F5F0E6",
      fg: "#2B2118",
      ref: "#A89B89",
      num: "#5D7B61",
      border: "border-sepia-border",
      footBorder: "#E3D9C5"
    },
    {
      label: t.dark,
      bg: "#121212",
      fg: "#F0F0F0",
      ref: "#757575",
      num: "#7A9E7E",
      border: "border-dark-border",
      footBorder: "#2C2C2C"
    }
  ];

  return (
    <section id="temas" className="mx-auto max-w-[1180px] px-6 pb-5 pt-20 sm:px-8">
      <div className="text-center">
        <p className="text-[12px] font-bold uppercase tracking-[2.4px] text-primary">{t.eyebrow}</p>
        <h3 className="mx-auto mt-4 max-w-[560px] font-serif text-[28px] font-semibold leading-[1.14] tracking-[-0.4px] text-text-primary sm:text-[34px]">
          {t.title}
        </h3>
      </div>
      <div className="mt-11 grid gap-[22px] sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className={`overflow-hidden rounded-[24px] border ${card.border}`}>
            <div className="px-[30px] pb-[34px] pt-8" style={{ background: card.bg }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.8px]" style={{ color: card.ref }}>
                {t.reference}
              </p>
              <p className="mt-3.5 font-serif text-[19px] leading-[1.62]" style={{ color: card.fg }}>
                <span className="mr-1.5 text-[13px] font-bold" style={{ color: card.num }}>
                  {t.verseNumber}
                </span>
                {t.verse}
              </p>
            </div>
            <div
              className="border-t px-[30px] py-[15px] text-[14px] font-semibold"
              style={{ background: card.bg, color: card.fg, borderColor: card.footBorder }}
            >
              {card.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ClosingCta({ dict }: { dict: Dictionary }) {
  return (
    <section className="mx-auto mt-24 max-w-[1180px] px-6 sm:px-8">
      <div
        className="relative overflow-hidden rounded-[32px] px-6 py-20 text-center sm:px-10"
        style={{
          background: "radial-gradient(120% 120% at 30% 18%, var(--color-brand-mid), var(--color-brand-deep))"
        }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-[-160px] h-[520px] w-[520px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(245,239,224,.09) 0deg 2.2deg, rgba(245,239,224,0) 2.2deg 18deg)",
            WebkitMaskImage: "radial-gradient(circle, transparent 150px, #000 200px, transparent 300px)",
            maskImage: "radial-gradient(circle, transparent 150px, #000 200px, transparent 300px)"
          }}
        />
        <div className="relative">
          <h2 className="mx-auto max-w-[560px] text-balance font-serif text-[32px] font-semibold leading-[1.1] tracking-[-0.6px] text-cream sm:text-[42px]">
            {dict.closing.title}
          </h2>
          <p className="mx-auto mt-[18px] max-w-[440px] text-[18px] leading-[1.6] text-cream/[0.78]">
            {dict.closing.body}
          </p>
          <div className="mt-[34px] flex justify-center">
            <StoreButtons hero={dict.hero} variant="cream" center />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const f = dict.footer;
  // Key → route. The only place a legal path is written; labels come from the
  // dictionary by the same key, so the two can't drift out of sync.
  const legalRoutes: Record<LegalPageKey, string> = {
    privacy: "privacy",
    terms: "terms",
    deletion: "delete-account"
  };
  const legalLinks = (Object.keys(legalRoutes) as LegalPageKey[]).map((key) => ({
    label: f.legal[key],
    href: `/${locale}/${legalRoutes[key]}`
  }));
  const columns = [
    { title: f.productTitle, links: f.product },
    { title: f.supportTitle, links: f.support },
    { title: f.legalTitle, links: legalLinks }
  ];

  return (
    <footer className="mx-auto max-w-[1180px] px-6 pb-12 pt-20 sm:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-[18px] max-w-[280px] font-serif text-[16px] italic leading-[1.55] text-text-secondary">
            {f.tagline}
          </p>
          <p className="mt-[18px] text-[14px] text-text-tertiary">{f.site}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-[12px] font-bold uppercase tracking-[1.2px] text-text-tertiary">{col.title}</p>
            <div className="mt-4 flex flex-col gap-3">
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[15px] text-[#4A4A46] transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-[52px] flex flex-wrap items-center justify-between gap-3.5 border-t border-border-warm pt-[26px]">
        <p className="text-[14px] text-text-tertiary">{f.copyright}</p>
        <div className="flex items-center gap-[18px] text-text-tertiary">
          <a href="#" aria-label="Instagram" className="transition-colors hover:text-primary">
            <InstagramGlyph width={20} height={20} />
          </a>
          <a href="#" aria-label="X" className="transition-colors hover:text-primary">
            <XGlyph width={20} height={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
