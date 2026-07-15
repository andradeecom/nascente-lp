import type { Dictionary } from "../types";

// English — mirrors the approved pt/es copy for the Nascente Landing.
const en: Dictionary = {
  meta: {
    title: "Nascente — A Bible made for calm reading",
    description:
      "A Bible made for real reading: careful typography, fully offline reading, and your highlights, notes, and plans synced across every device.",
    localeName: "English"
  },
  nav: {
    features: "Features",
    themes: "Themes",
    faq: "FAQ",
    download: "Download"
  },
  hero: {
    eyebrow: "Offline Bible · Portuguese, Spanish & English",
    title: "The Word, with all the calm it deserves.",
    subtitle:
      "A Bible made for real reading: careful typography, fully offline reading, and your highlights, notes, and plans synced across every device.",
    appStoreSmall: "Download on the",
    appStore: "App Store",
    googlePlaySmall: "Get it on",
    googlePlay: "Google Play",
    rating: "4.9 on the App Store · over 3,000 ratings"
  },
  valueProp: {
    eyebrow: "Why Nascente",
    title: "Made for people who read every day.",
    body: "No ads, no social feed, no guilt. Just you and the text — with the right tools when you need them."
  },
  reading: {
    eyebrow: "Reading",
    title: "A page, not an app screen.",
    body: "Literata, a typeface built for long reading. Adjust the text size, choose your theme, and read for hours without tiring your eyes. Scripture is the focus — everything else steps aside.",
    tags: ["Adjustable size", "Ad-free", "Verses on the baseline"]
  },
  features: [
    {
      icon: "offline",
      title: "Offline reading",
      body: "Download a translation once and read anywhere, no connection and no rush."
    },
    {
      icon: "book",
      title: "Many translations",
      body: "Read free in English, Portuguese, and Spanish, with classics like KJV, Almeida, and Reina-Valera in Pro. Switch with a single tap."
    },
    {
      icon: "highlight",
      title: "Highlights and notes",
      body: "Mark verses by color and write your notes right beside the text."
    },
    {
      icon: "plans",
      title: "Reading plans",
      body: "Psalms in 30 days, Proverbs, and plans you create yourself, at your own pace."
    },
    {
      icon: "sync",
      title: "Secure sync",
      body: "Everything is saved on your device first — nothing is lost, even offline. Sign in and it syncs across your devices."
    },
    {
      icon: "themes",
      title: "Three themes",
      body: "Light, sepia, and dark — for the morning, the afternoon, and reading before bed."
    }
  ],
  themes: {
    eyebrow: "Three themes",
    title: "A comfortable read at any hour of the day.",
    reference: "John 1",
    verseNumber: "1",
    verse: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    light: "Light",
    sepia: "Sepia",
    dark: "Dark"
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "Everything you want to know.",
    contactPrefix: "Still have questions? Write to",
    contactEmail: "info@nascente.app",
    items: [
      {
        q: "Is Nascente free?",
        a: "Yes. Full reading in the free translations and the essential features are free. Nascente Pro adds the classic translations, highlights, notes, reading plans, and AI-powered study — but it never interrupts your reading."
      },
      {
        q: "Does it work without internet?",
        a: "Yes. Download a translation once and read offline forever. Your highlights and notes are saved on your device and synced when you're back online."
      },
      {
        q: "Which translations are available?",
        a: "Free: the Open New Living Bible (Portuguese and Spanish) and the American Standard Version (English). Pro unlocks the classics — Almeida 1911 and Bíblia Livre, Reina-Valera 1909 and Sagradas Escrituras 1569, and the KJV and World English Bible. All bundled and fully offline."
      },
      {
        q: "Are my highlights saved?",
        a: "Yes — everything is saved on your device first, so it works fully offline and nothing is lost. Sign in for a free account and your highlights, notes, and plans also sync across your devices."
      },
      {
        q: "Is there an Android and iPhone version?",
        a: "Yes, for iOS and Android, with the same reading experience and sync across both."
      },
      {
        q: "What comes with Nascente Pro?",
        a: "The classic translations, highlights, notes, and bookmarks, reading plans, and AI-powered study (explanations, chapter summaries, and devotionals)."
      }
    ]
  },
  closing: {
    title: "Start reading today, calmly.",
    body: "Free to start. Download Nascente and take the Word with you — wherever you are, with or without internet."
  },
  footer: {
    tagline: "A Bible made for calm reading.",
    site: "nascente.app",
    productTitle: "Product",
    product: [
      { label: "Features", href: "#recursos" },
      { label: "Reading themes", href: "#temas" },
      { label: "Nascente Pro", href: "#baixar" },
      { label: "What's new", href: "#baixar" }
    ],
    supportTitle: "Support",
    support: [
      { label: "FAQ", href: "#perguntas" },
      { label: "Contact", href: "mailto:info@nascente.app" },
      { label: "Status", href: "#" }
    ],
    legalTitle: "Legal",
    legal: [
      { label: "Privacy", href: "#" },
      { label: "Terms of use", href: "#" }
    ],
    copyright: "© 2026 Nascente · Made with care for readers."
  }
};

export default en;
