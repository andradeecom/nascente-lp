export type FeatureIcon = "offline" | "book" | "highlight" | "plans" | "sync" | "themes";

export interface FooterLink {
  label: string;
  href: string;
}

/**
 * Legal pages are keyed, not positional. Each key maps to a real route under
 * `/[locale]/`, and the dictionaries supply only the label — the href is built
 * in `Footer` from the key, so a label can never drift onto the wrong page.
 * Adding a legal route means adding a key here, which then fails typecheck in
 * every dictionary until each one supplies a translated label.
 */
export type LegalPageKey = "privacy" | "terms" | "deletion";

export type LegalLinkLabels = Record<LegalPageKey, string>;

export interface LandingCopy {
  eyebrow: string;
  title: string;
  intro: string;
  download: string;
  android: string;
  features: [string, string][];
  light: string;
  dark: string;
  verse: string;
  lightCaption: string;
  darkCaption: string;
  faqLabel: string;
  faqTitle: string;
  contact: string;
  contactLink: string;
  faq: [string, string][];
  close: string;
  closeSub: string;
  featuresLabel: string;
  themesLabel: string;
  languageLabel: string;
  contactLabel: string;
  carousel: {
    title: string;
    slides: string[];
    language: string;
    descriptions: string[];
  };
}

export interface Dictionary {
  landing: LandingCopy;
  meta: {
    title: string;
    description: string;
    localeName: string;
  };
  nav: {
    features: string;
    themes: string;
    faq: string;
    download: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    appStoreSmall: string;
    appStore: string;
    googlePlaySmall: string;
    googlePlay: string;
    rating: string;
  };
  valueProp: {
    eyebrow: string;
    title: string;
    body: string;
  };
  reading: {
    eyebrow: string;
    title: string;
    body: string;
    tags: string[];
  };
  features: Array<{
    icon: FeatureIcon;
    title: string;
    body: string;
  }>;
  themes: {
    eyebrow: string;
    title: string;
    reference: string;
    verseNumber: string;
    verse: string;
    light: string;
    sepia: string;
    dark: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    contactPrefix: string;
    contactEmail: string;
    items: Array<{ q: string; a: string }>;
  };
  closing: {
    title: string;
    body: string;
  };
  footer: {
    tagline: string;
    site: string;
    productTitle: string;
    product: FooterLink[];
    supportTitle: string;
    support: FooterLink[];
    legalTitle: string;
    legal: LegalLinkLabels;
    copyright: string;
  };
  legal: {
    backHome: string;
    updated: string;
    privacy: LegalPage;
    terms: LegalPage;
    deletion: LegalPage;
  };
  unsubscribe: {
    title: string;
    intro: string;
    confirm: string;
    confirming: string;
    success: string;
    error: string;
    invalid: string;
  };
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPage {
  updated?: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}
