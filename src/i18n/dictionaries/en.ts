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
      intro:
        "Nascente is built to work fully offline, with no account required. This page explains what happens on the parts of the app that do use the network: signing in, syncing your study data, AI features, and subscriptions.",
      sections: [
        {
          heading: "Reading without an account",
          body: [
            "You can read the Bible in Nascente without ever creating an account. The bundled translations live on your device, and your reading progress and streak are stored locally — nothing is sent anywhere.",
            "An account is only needed to sync your data across devices or to subscribe to Nascente Pro."
          ]
        },
        {
          heading: "Information we collect",
          body: [
            "Account information: if you sign in, we collect your email address and basic profile info from the sign-in method you choose — email and password, Google Sign-In, or Apple Sign-In — through our authentication provider, Supabase.",
            "Synced content: if you're signed in, your highlights, notes, bookmarks, reading-plan enrollments and progress are stored on Supabase's servers so they sync across your devices. This content is scoped to your account and not visible to other users.",
            "AI inputs: when you use an AI study feature (Explain, chapter summary, devotional, prayer prompt, or the AI plan generator), the relevant Bible passage and, for the plan generator, your topic prompt are sent to our AI provider to generate a response. We do not send your highlights, notes, or account details to the AI provider.",
            "Subscription status: your Pro/free tier is stored in our database and kept in sync with our billing partner, RevenueCat, so your purchase is recognized across devices."
          ]
        },
        {
          heading: "How we use your information",
          body: [
            "To provide the service you're using: signing you in, syncing your study data across devices, generating AI study content, and recognizing your Pro subscription.",
            "We do not sell your data, and we do not use advertising trackers or third-party analytics SDKs in Nascente."
          ]
        },
        {
          heading: "Third parties we work with",
          body: [
            "Supabase — hosts our database and handles authentication (email/password, Google Sign-In, Apple Sign-In) and the sync of your highlights, notes, bookmarks, and reading-plan data.",
            "Google (Gemini API) — processes the Bible passage text (and, for the AI plan generator, your topic prompt) needed to generate AI study content. We don't send it your highlights, notes, or identity.",
            "RevenueCat — manages subscription status and links your purchase to your account.",
            "Apple App Store / Google Play — process your subscription payment directly. Nascente never receives or stores your payment card details."
          ]
        },
        {
          heading: "Data retention",
          body: [
            "Deleted highlights, notes, and bookmarks are kept for up to 90 days (to let the deletion sync to all your devices) before being permanently removed.",
            "Private AI-generated reading plans that are removed, finished, or left inactive for 30 days are permanently deleted by an automated process. Plans you're actively working through are never deleted this way.",
            "If you delete your account, your synced highlights, notes, bookmarks, reading plans, and progress are deleted from our servers. Content already downloaded to a device you're signed out of, or that was never synced, is not affected by this."
          ]
        },
        {
          heading: "Your rights",
          body: [
            "You can delete your account and all data associated with it directly in the app, at any time, under Settings → Profile → Delete Account. Deletion is immediate and permanent, and removes your synced data as described above.",
            "If you no longer have the app installed, or want to request access to or correction of your data, write to support@nascente.app. The full steps, what is deleted, and retention periods are described on the account deletion page: nascente.app/en/delete-account.",
            "Because reading itself doesn't require an account, you can also simply stop signing in — your on-device data stays local and nothing further is synced."
          ]
        },
        {
          heading: "Children",
          body: [
            "Nascente is not directed at children under 13, and we do not knowingly collect account information from them."
          ]
        },
        {
          heading: "Changes to this policy",
          body: [
            "If we make material changes to this policy, we'll update the date below and, where appropriate, notify you in the app."
          ]
        },
        {
          heading: "Contact",
          body: ["Questions about this policy? Write to info@nascente.app."]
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
            "This data is removed from our servers immediately, at the moment you confirm the deletion."
          ]
        },
        {
          heading: "Data that is retained",
          body: [
            "Backups: our encrypted database backups are retained for up to 7 days before being automatically overwritten. During that window your data may exist only in those backups, from which it is not restored for use.",
            "Your reading progress and streak stored locally on your device are not tied to your account and keep working without one, so they are not erased by account deletion. To remove them, uninstall the app.",
            "Billing records: if you subscribed to Nascente Pro, Apple, Google, and our billing partner RevenueCat retain transaction records for the period required by tax and accounting law. Those records are held by them, not by us, and subscriptions are cancelled in your Apple ID or Google Play account.",
            "Technical logs that do not identify you personally, used for security and diagnostics, may be retained for up to 30 days."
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
          body: [
            "Questions about account or data deletion? Write to support@nascente.app."
          ]
        }
      ]
    }
  },
  unsubscribe: {
    title: "Unsubscribe from research emails",
    intro: "Confirm below to stop receiving Nascente research emails. You will still receive essential account emails, such as confirmation and password reset.",
    confirm: "Stop sending me these",
    confirming: "Unsubscribing...",
    success: "Done! You will no longer receive Nascente research emails. God bless you.",
    error: "We couldn't complete this right now. Please try again shortly or write to info@nascente.app.",
    invalid: "This link is invalid or incomplete. If you need help, write to info@nascente.app."
  }
};

export default en;
