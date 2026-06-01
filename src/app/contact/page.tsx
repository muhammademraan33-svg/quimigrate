import type { Metadata } from "next";
import { site } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";

const { hero, sidebar } = site.contact;

export const metadata: Metadata = {
  title: "Contact",
  description: site.contact.hero.subtitle,
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-night-900"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(55%_70%_at_85%_-10%,rgba(20,183,143,0.22),transparent_60%)]"
      />
      <div className="container-page relative py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Intro / sidebar */}
          <div className="lg:pt-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-300 ring-1 ring-brand-400/25">
              {hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-white/70">
              {hero.subtitle}
            </p>

            <div className="mt-10 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
              <h2 className="text-sm font-semibold text-ink-900">
                {sidebar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {sidebar.body}
              </p>
              <a
                href={`mailto:${site.brand.email}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <rect
                    x="2.5"
                    y="4"
                    width="15"
                    height="12"
                    rx="2.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m3.5 6 6.5 5 6.5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {site.brand.email}
              </a>
            </div>
          </div>

          {/* Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
