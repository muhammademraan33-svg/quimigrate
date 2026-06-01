import type { Metadata } from "next";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";
import { PrivacyIllustration } from "@/components/illustrations/PrivacyIllustration";

const { hero, story, founder, privacy } = site.about;

export const metadata: Metadata = {
  title: "About",
  description: site.about.hero.subtitle,
};

export default function AboutPage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-night-900 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(55%_60%_at_80%_-10%,rgba(20,183,143,0.2),transparent_60%)]"
        />
        <div className="container-page relative py-16 text-center md:py-24">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-300 ring-1 ring-brand-400/25">
            {hero.eyebrow}
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* ───────── Story ───────── */}
      <section className="py-12 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow={story.eyebrow}
            title={story.title}
            align="left"
            className="lg:sticky lg:top-28"
          />
          <div className="flex flex-col gap-5">
            {story.paragraphs.map((p, i) => (
              <p key={i} className="text-pretty text-base leading-relaxed text-ink-700">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Founder ───────── */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-page">
          <figure className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">{founder.eyebrow}</span>
            <blockquote className="mt-6 text-balance font-serif text-2xl font-medium leading-snug text-ink-900 sm:text-3xl">
              <span className="text-brand-400">&ldquo;</span>
              {founder.quote}
              <span className="text-brand-400">&rdquo;</span>
            </blockquote>
            <figcaption className="mt-8 flex flex-col items-center gap-3">
              <span
                aria-hidden
                className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-lg font-semibold text-white"
              >
                {initials(founder.name)}
              </span>
              <div>
                <div className="font-semibold text-ink-900">{founder.name}</div>
                <div className="text-sm text-ink-500">{founder.role}</div>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────── Privacy ───────── */}
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow={privacy.eyebrow}
              title={privacy.title}
              align="left"
            />
            <div className="mt-5 flex flex-col gap-4">
              {privacy.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-ink-700">
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {privacy.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink-700 shadow-soft"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3" aria-hidden="true">
                      <path
                        d="m5 10 3 3 7-7.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-first lg:order-last">
            <PrivacyIllustration className="mx-auto w-full max-w-sm" />
          </div>
        </div>
      </section>
    </>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}
