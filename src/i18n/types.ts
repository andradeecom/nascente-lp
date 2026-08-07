export type FeatureIcon =
  | "offline"
  | "book"
  | "highlight"
  | "plans"
  | "sync"
  | "themes";

export interface FooterLink {
  label: string;
  href: string;
}

export interface Dictionary {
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
    legal: FooterLink[];
    copyright: string;
  };
  legal: {
    backHome: string;
    updated: string;
    privacy: LegalPage;
    terms: LegalPage;
    deletion: LegalPage;
  };
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPage {
  title: string;
  intro: string;
  sections: LegalSection[];
}
