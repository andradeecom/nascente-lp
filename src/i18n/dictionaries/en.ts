import type { Dictionary } from "../types";

// English — mirrors the approved pt/es copy for the Nascente Landing.
const en: Dictionary = {
  landing: {
    eyebrow: "Read offline",
    title: "Read Scripture without the noise.",
    intro: "Read the Bible offline, explore free translations, and study at your own pace with Nascente.",
    download: "Download on the App Store",
    android: "Android coming soon",
    features: [
      ["Read offline", "Bible translations come with the app, ready to read without an internet connection."],
      ["Highlights & notes", "With Pro, highlight verses, save bookmarks, and keep personal notes."],
      ["Study & reading plans", "Explore reading plans and AI study tools with Pro. AI generation requires internet."]
    ],
    light: "THEME 01 · LIGHT",
    dark: "THEME 02 · DARK",
    verse: "In the beginning was the Word, and the Word was with God.",
    lightCaption: "Clear reading for the daytime",
    darkCaption: "Comfortable reading in the evening",
    faqLabel: "Questions & answers",
    faqTitle: "Everything you want to know.",
    contact: "Still have questions?",
    contactLink: "Email us",
    faq: [
      [
        "Is Nascente free?",
        "Reading, search, and all bundled translations are free. Pro adds highlights, notes, bookmarks, plans, and AI study."
      ],
      [
        "Are my highlights saved offline?",
        "Highlights, bookmarks, and notes are stored on your device and sync when you are signed in and online."
      ],
      ["Is there an Android and iPhone version?", "Available on iPhone. Android is coming soon."]
    ],
    close: "Start reading today, calmly.",
    closeSub: "Free Bible reading · Offline access",
    featuresLabel: "Features",
    themesLabel: "Reading themes",
    languageLabel: "Language",
    contactLabel: "Contact",
    carousel: {
      title: "Explore the app",
      slides: ["Home", "Bible", "Plans", "Study"],
      language: "App screens",
      descriptions: [
        "Home screen with verse of the day and reading progress",
        "Bible reader showing the beginning of Genesis",
        "Reading plans and their progress",
        "Highlighted verses in the study section"
      ]
    }
  },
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
      body: "Read in English, Portuguese, and Spanish — Nueva Traducción BibliaTodo, Reina-Valera 1909, Bíblia Livre, Almeida, KJV and more, all free. Switch with a single tap."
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
        a: "Yes. Reading, search, and every Bible translation are free. Nascente Pro adds highlights, notes, bookmarks, reading plans, and AI-powered study — but it never interrupts your reading."
      },
      {
        q: "Does it work without internet?",
        a: "Yes. Download a translation once and read offline forever. Your highlights and notes are saved on your device and synced when you're back online."
      },
      {
        q: "Which translations are available?",
        a: "All free. Portuguese: Bíblia Livre, Almeida 1911, and Nova Bíblia Viva. Spanish: Nueva Traducción BibliaTodo, Reina-Valera 1909, Nueva Biblia Viva, and Sagradas Escrituras 1569. English: World English Bible, KJV, and American Standard Version. All bundled and fully offline."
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
        a: "Highlights, notes, and bookmarks, reading plans, and AI-powered study (explanations, chapter summaries, and devotionals)."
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
      { label: "Contact", href: "mailto:info@nascente.app" }
    ],
    legalTitle: "Legal",
    legal: {
      privacy: "Privacy",
      terms: "Terms of use",
      deletion: "Delete account"
    },
    copyright: "© 2026 Nascente · Made with care for readers."
  },
  legal: {
    backHome: "Back to Nascente",
    updated: "Last updated: July 19, 2026",
    privacy: {
      title: "Privacy Policy",
      updated: "Last updated December 26, 2026",
      intro:
        "Andradee Apps develops Nascente. You can read the Bible offline without an account. This policy explains what stays on your device and what we process when you connect.",
      sections: [
        {
          heading: "Reading and sync",
          body: [
            "Bible translations are stored on your device. Guest progress and streaks do not sync across devices. Analytics can still record chapters read and streak milestones. When you sign in, we sync progress, reading plans, highlights, notes and bookmarks across devices. Reading and study data may reveal religious interests."
          ]
        },
        {
          heading: "Your account",
          body: [
            "Our API and PostgreSQL database run on Hetzner. We use Better Auth for email and password sign-in and for sign-in with Apple or Google. We process your user ID, email, name, language, session information and the profile details your sign-in provider shares. Optional profile photos are stored privately in Cloudflare R2 and served through temporary signed links."
          ]
        },
        {
          heading: "Analytics and session recordings",
          body: [
            "We use PostHog to understand how people use Nascente and to diagnose errors, including in guest mode. It can receive device and session identifiers, app versions, crash reports, screens visited and actions such as opening a book, chapter or translation. We link events to your user ID when you sign in.",
            "PostHog can record interactions for session replay. We configure it to mask text inputs and images. Other visible text, including study content, may appear in recordings."
          ]
        },
        {
          heading: "Security and updates",
          body: [
            "Cloudflare helps protect network traffic. We use Hot Updater to deliver app updates. These services may process IP addresses, installation identifiers, version numbers and update events."
          ]
        },
        {
          heading: "AI study tools",
          body: [
            "When you request AI content, we send Google Gemini the relevant passage or reference and any topic you enter for a plan. Avoid including personal information in prompts. We may cache generated content and record usage to manage limits and costs."
          ]
        },
        {
          heading: "Payments",
          body: [
            "Apple or Google processes payments. RevenueCat uses account identifiers, purchase and restore records and subscription status to manage Pro access. We do not receive your payment card details or sell your personal data."
          ]
        },
        {
          heading: "Email",
          body: [
            "Resend delivers verification and password reset messages. We may also invite you to give feedback based on your plan and how long you have used it. We record invitations and opt-outs. The unsubscribe link stops research emails only. Account emails continue."
          ]
        },
        {
          heading: "Retention and deletion",
          body: [
            "We keep synced data to provide your account. Deleted highlights, notes and bookmarks become eligible for cleanup after 90 days so deletions can sync. Inactive private AI plans may be removed after 30 days. Backups and the temporary migration copy on Supabase may retain data after deletion until those copies are removed.",
            "To delete your account and synced content, open Settings → Profile → Delete Account. Local copies may remain on other devices. Cancel subscriptions separately in the store. Stores and service providers may retain transaction records."
          ]
        },
        {
          heading: "Your choices and contact",
          body: [
            "For access, corrections, deletion or questions about recordings, email support@nascente.app. For other privacy questions, contact info@nascente.app. Nascente is not directed at children under 13. We do not knowingly collect account information from them. We update the date above when this policy changes."
          ]
        }
      ]
    },
    terms: {
      title: "Terms of Use",
      intro:
        "These terms cover your use of Nascente. Please read them alongside our Privacy Policy, which explains what data we collect and why.",
      sections: [
        {
          heading: "Acceptance of these terms",
          body: [
            "By downloading or using Nascente, you agree to these terms. If you don't agree, please don't use the app."
          ]
        },
        {
          heading: "The service",
          body: [
            "Reading the Bible, search, and basic navigation are free, unlimited, and available offline once a translation is downloaded — this will never change or require a subscription.",
            "Nascente Pro is a paid subscription that unlocks the study and organization layer: highlights, notes, bookmarks, reading plans, cross-device sync of that data, and AI-powered study tools."
          ]
        },
        {
          heading: "Accounts",
          body: [
            "An account is optional for reading, and required to sync your data across devices or subscribe to Pro. You can sign in with email and password, Google Sign-In, or Apple Sign-In.",
            "You're responsible for keeping your account credentials secure."
          ]
        },
        {
          heading: "Subscriptions & billing",
          body: [
            "Nascente Pro is offered as a monthly or annual auto-renewing subscription. Payment is processed by the Apple App Store or Google Play, depending on where you subscribed — Nascente does not process or store payment details directly.",
            "Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel your subscription through your Apple ID or Google Play account settings, not in the app.",
            "Refunds are handled according to Apple's and Google's respective store policies, not by Nascente directly."
          ]
        },
        {
          heading: "AI features & usage limits",
          body: [
            'AI study tools (Explain, chapter summaries, devotionals, prayer prompts, and the AI reading-plan generator) are available to Pro subscribers and are metered to prevent abuse: currently up to 100 explanations, 50 follow-up/"go deeper" questions, and 10 AI-generated reading plans per 30-day billing cycle, plus an overall usage cap. These limits may be adjusted over time.',
            "AI-generated content (explanations, summaries, devotionals, and generated reading plans) is produced by an automated language model. It is provided to support personal study and reflection, and is not a substitute for pastoral guidance, professional counsel, or theological authority. Always use your own judgment and consult trusted sources or leaders for matters of doctrine or personal guidance.",
            "Private AI-generated reading plans that go unused — removed, completed, or inactive — for 30 days are automatically and permanently deleted. Plans you're actively using are not affected."
          ]
        },
        {
          heading: "Acceptable use",
          body: [
            "Don't use Nascente to attempt to disrupt the service, access other users' data, or misuse the AI features to generate content unrelated to Bible study."
          ]
        },
        {
          heading: "Content & translations",
          body: [
            "Nascente bundles Bible translations that are public domain or available under open licenses (such as Creative Commons). Attribution for openly-licensed translations is provided in the app's Credits screen.",
            "Nascente's app design, branding, and software are the property of Nascente and may not be copied or redistributed without permission."
          ]
        },
        {
          heading: "Disclaimers & limitation of liability",
          body: [
            'Nascente is provided "as is," without warranties of any kind. We work to keep the app reliable and your data safe, but we don\'t guarantee uninterrupted or error-free service.',
            "To the maximum extent permitted by law, Nascente is not liable for indirect, incidental, or consequential damages arising from your use of the app."
          ]
        },
        {
          heading: "Termination",
          body: [
            "You can stop using Nascente and delete your account at any time. We may suspend or terminate access for accounts that violate these terms."
          ]
        },
        {
          heading: "Governing law",
          body: [
            'Nascente is operated by Laila Rejane dos Reis Flausino, a self-employed professional ("autónomo") based in Spain. These terms are governed by Spanish law, without regard to conflict-of-law principles, and any dispute will be submitted to the courts of Spain, except where mandatory consumer-protection law gives you the right to bring a claim in the courts of your own country of residence.',
            "If you're a consumer in the EU/EEA or UK, nothing in these terms takes away the protections you're entitled to under the mandatory consumer-protection laws of the country where you live."
          ]
        },
        {
          heading: "Changes to these terms",
          body: [
            "If we make material changes to these terms, we'll update the date below and, where appropriate, notify you in the app."
          ]
        },
        {
          heading: "Contact",
          body: ["Questions about these terms? Write to info@nascente.app."]
        }
      ]
    },
    deletion: {
      updated: "Last updated December 26, 2026",
      title: "Delete your account and data",
      intro:
        "Nascente, developed by Andradee Apps, lets you delete your account and all data associated with it directly in the app, at any time. This page explains how to do that, what gets deleted, and what to do if you no longer have the app installed.",
      sections: [
        {
          heading: "How to delete your account in the app",
          body: [
            "1. Open Nascente on your device.",
            "2. Tap the Settings tab.",
            "3. Tap Profile.",
            "4. Tap Delete Account.",
            "5. Read the confirmation notice and tap Delete permanently.",
            "Deletion is immediate and permanent. It cannot be undone, and there is no waiting period during which the account can be recovered."
          ]
        },
        {
          heading: "If you no longer have the app installed",
          body: [
            "If you have uninstalled Nascente, lost access to your device, or cannot sign in, write to support@nascente.app from the email address associated with your account and request deletion.",
            "We respond within 7 days and complete the deletion within 30 days of confirming that the request came from the account holder."
          ]
        },
        {
          heading: "Data that is deleted",
          body: [
            "Your account and profile information: email address, name, and profile photo.",
            "All of your synced study content: highlights, notes, and bookmarks.",
            "Your reading plans: enrollments, progress, completed days, and any AI-generated plans you own.",
            "Your subscription status and AI feature usage counters.",
            "We remove the account from the active database when deletion succeeds. Profile photos are queued for removal."
          ]
        },
        {
          heading: "Data that is retained",
          body: [
            "Backups and the temporary migration copy on Supabase may retain data after deletion until those copies are removed.",
            "Copies on your devices may remain. To remove local data, delete the app and its data on each device.",
            "Billing records: if you subscribed to Nascente Pro, Apple, Google, and our billing partner RevenueCat retain transaction records for the period required by tax and accounting law. Those records are held by them, not by us, and subscriptions are cancelled in your Apple ID or Google Play account.",
            "Analytics and diagnostic records may remain with PostHog. Contact support@nascente.app for help requesting deletion."
          ]
        },
        {
          heading: "Cancel your subscription before deleting",
          body: [
            "Deleting your Nascente account does not automatically cancel an active Nascente Pro subscription, because billing is handled by the store you subscribed through.",
            "If you have an active subscription, cancel it first in your Apple ID or Google Play account settings, then delete your account."
          ]
        },
        {
          heading: "Contact",
          body: ["Questions about account or data deletion? Write to support@nascente.app."]
        }
      ]
    }
  },
  unsubscribe: {
    title: "Unsubscribe from research emails",
    intro:
      "Confirm below to stop receiving Nascente research emails. You will still receive essential account emails, such as confirmation and password reset.",
    confirm: "Stop sending me these",
    confirming: "Unsubscribing...",
    success: "Done! You will no longer receive Nascente research emails. God bless you.",
    error: "We couldn't complete this right now. Please try again shortly or write to info@nascente.app.",
    invalid: "This link is invalid or incomplete. If you need help, write to info@nascente.app."
  }
};

export default en;
