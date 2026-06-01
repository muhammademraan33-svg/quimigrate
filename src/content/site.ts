/**
 * ┌─────────────────────────────────────────────────────────────────────┐
 * │  QUIMIGRATE.AI — SINGLE-SOURCE CONTENT FILE                          │
 * │                                                                     │
 * │  This is your "mini CMS". Every headline, paragraph, button label,  │
 * │  link, and form option used across the site lives here. To update   │
 * │  the website copy, edit the strings below and redeploy — you do NOT │
 * │  need to touch any of the React/layout code.                        │
 * │                                                                     │
 * │  To swap an illustration for a real screenshot later, drop the      │
 * │  image into /public and point the relevant `image` field at it,     │
 * │  e.g. image: "/screenshots/chat.png".                               │
 * └─────────────────────────────────────────────────────────────────────┘
 */

export const site = {
  /** Global brand + navigation */
  brand: {
    name: "Quimigrate",
    nameAccent: ".AI",
    tagline: "AI-guided immigration form preparation",
    /** Where the "Launch the app" / sign-up CTA should point. */
    appUrl: "https://app.quimigrate.ai",
    parentSiteUrl: "https://quimigrate.com",
    email: "hello@quimigrate.ai",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** ───────────────────────── HOME ───────────────────────── */
  home: {
    hero: {
      eyebrow: "Self-guided immigration filing",
      title: "Immigration forms, prepared in plain English.",
      highlight: "in plain English",
      subtitle:
        "Quimigrate.AI is a friendly chatbot that walks individuals and law firms through immigration-form preparation — asking the right questions, building your document checklist, and assembling a filing-ready package in a fraction of the usual time.",
      primaryCta: { label: "Launch the app", href: "https://app.quimigrate.ai" },
      secondaryCta: { label: "Talk to our team", href: "/contact" },
      stats: [
        { value: "10×", label: "Faster than manual prep" },
        { value: "50+", label: "USCIS forms supported" },
        { value: "24/7", label: "Always-on guidance" },
      ],
    },

    trust: {
      label: "Built on a foundation you can trust",
      items: [
        "Bank-grade 256-bit encryption",
        "50+ USCIS forms supported",
        "Built by Quimigrate's immigration team",
        "Clear hand-off to licensed attorneys",
      ],
    },

    valueProps: {
      eyebrow: "Why Quimigrate.AI",
      title: "Less paperwork anxiety. More forward motion.",
      subtitle:
        "Whether you're filing for yourself or managing hundreds of cases, the assistant keeps every form accurate, complete, and on schedule.",
      items: [
        {
          icon: "chat",
          title: "Conversational intake",
          body: "Answer simple questions in everyday language. The assistant maps your answers to the correct fields on the correct forms — no legalese required.",
        },
        {
          icon: "checklist",
          title: "Smart document checklists",
          body: "Get a tailored, always-current list of exactly what to gather, so nothing is missing when it's time to file.",
        },
        {
          icon: "document",
          title: "Filing-ready packages",
          body: "Review a clean, organized package with step-by-step filing instructions you can submit with confidence.",
        },
      ],
    },

    audiences: {
      eyebrow: "Built for two audiences",
      title: "One assistant, tailored to how you work.",
      cards: [
        {
          kind: "Individuals",
          title: "Confident DIY filing",
          body: "Skip the guesswork. Quimigrate.AI guides you question-by-question, flags common mistakes before they happen, and hands you a package that's ready to mail or e-file.",
          bullets: [
            "Plain-language explanations at every step",
            "Personalized document checklist",
            "Built-in error and completeness checks",
          ],
        },
        {
          kind: "Law firms",
          title: "Scale your caseload",
          body: "Automate first-draft intake and document prep so your attorneys and paralegals spend time on judgment, not data entry. Onboard clients faster and take on more cases.",
          bullets: [
            "Bulk intake across clients",
            "Consistent, reviewable first drafts",
            "Hand-off ready for attorney review",
          ],
        },
      ],
    },

    steps: {
      eyebrow: "How it works",
      title: "From first question to filing-ready in three steps.",
      items: [
        {
          step: "01",
          title: "Tell us about your case",
          body: "Chat through a short, guided questionnaire. No accounts to decode, no forms to download first.",
        },
        {
          step: "02",
          title: "Gather your documents",
          body: "Follow a checklist built just for your situation, and upload as you go.",
        },
        {
          step: "03",
          title: "Review & file",
          body: "Get a polished package and clear filing instructions — submit yourself or route to your attorney.",
        },
      ],
    },

    cta: {
      title: "Ready to take the paperwork off your plate?",
      subtitle:
        "Start a guided session in minutes, or book a walkthrough for your firm.",
      primaryCta: { label: "Get started free", href: "https://app.quimigrate.ai" },
      secondaryCta: { label: "Request a firm demo", href: "/contact" },
    },
  },

  /** ───────────────────────── ABOUT ───────────────────────── */
  about: {
    hero: {
      eyebrow: "About us",
      title: "The smartest part of Quimigrate, set free.",
      subtitle:
        "Quimigrate.AI grew out of a simple observation at Quimigrate: most of the stress in an immigration case isn't the law — it's the forms.",
    },

    story: {
      eyebrow: "Our story",
      title: "From a law practice to an assistant for everyone.",
      paragraphs: [
        "Quimigrate began as a flat-fee immigration practice built on a single promise: a clear, transparent path through a famously opaque system. As we helped thousands of clients file, one pattern kept surfacing — the slowest, most error-prone step was almost always the paperwork itself.",
        "So we built an AI assistant to fix exactly that. It started as an internal tool that helped our own team prepare forms faster and more accurately. It worked so well that we spun it into its own product — Quimigrate.AI — so individuals and firms everywhere can use the same guided experience our attorneys trust.",
        "Today, Quimigrate.AI carries the same values as its parent: transparency, accessibility, and a deep respect for how much these cases matter to the people behind them.",
      ],
    },

    founder: {
      eyebrow: "From the founder",
      name: "Gabriel Vadasz",
      role: "Founder, Quimigrate & Quimigrate.AI",
      quote:
        "I started Quimigrate because immigration shouldn't require a decoder ring. Quimigrate.AI is the next step in that mission — taking the expertise we've built helping thousands of clients and putting a patient, knowledgeable guide in everyone's pocket.",
    },

    privacy: {
      eyebrow: "Privacy & compliance",
      title: "Your information is treated with the care it deserves.",
      paragraphs: [
        "Immigration files contain some of the most sensitive information a person will ever share. We treat it that way. All data is encrypted in transit and at rest, access is tightly controlled, and we never sell your information.",
        "Quimigrate.AI is built to support compliant workflows for both individuals and law firms — including data-handling practices aligned with modern privacy regulations. Quimigrate.AI is a self-guided software tool and does not, by itself, constitute legal advice; cases requiring attorney review can be routed to a licensed professional.",
      ],
      points: [
        "Encrypted in transit and at rest",
        "No selling of personal data — ever",
        "Granular, role-based access controls",
        "Clear hand-off path to licensed attorneys",
      ],
    },
  },

  /** ───────────────────────── CONTACT ───────────────────────── */
  contact: {
    hero: {
      eyebrow: "Contact us",
      title: "Let's bring Quimigrate.AI to your firm.",
      subtitle:
        "Tell us a little about your practice and your caseload. We'll follow up with a tailored walkthrough and pricing for firms of your size.",
    },

    /** Options for the intake form's select fields — edit freely. */
    form: {
      firmSizes: [
        { value: "solo", label: "Solo practitioner" },
        { value: "small", label: "Small (2–10)" },
        { value: "medium", label: "Medium (11–50)" },
        { value: "large", label: "Large (50+)" },
      ],
      caseloads: [
        { value: "1-10", label: "1–10 cases / month" },
        { value: "11-50", label: "11–50 cases / month" },
        { value: "51-150", label: "51–150 cases / month" },
        { value: "150+", label: "150+ cases / month" },
      ],
      successTitle: "Thanks — we've got your details!",
      successBody:
        "A member of the Quimigrate.AI team will reach out within one business day to schedule your walkthrough.",
    },

    sidebar: {
      title: "Prefer email?",
      body: "Reach us directly and we'll route your message to the right person.",
    },
  },

  /** ───────────────────────── FOOTER ───────────────────────── */
  footer: {
    blurb:
      "AI-guided immigration form preparation for individuals and law firms. A Quimigrate product.",
    contact: {
      title: "Get in touch",
      email: "hello@quimigrate.ai",
      responseNote: "We respond within one business day.",
    },
    columns: [
      {
        title: "Product",
        links: [
          { label: "Home", href: "/" },
          { label: "Launch the app", href: "https://app.quimigrate.ai" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Quimigrate.com", href: "https://quimigrate.com" },
        ],
      },
    ],
    legal:
      "Quimigrate.AI is a self-guided software tool and is not a law firm. Use of the assistant does not create an attorney-client relationship and does not constitute legal advice.",
  },
} as const;

export type Site = typeof site;
