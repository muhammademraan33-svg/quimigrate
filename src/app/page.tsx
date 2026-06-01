import { site } from "@/content/site";
import { ButtonLink, ArrowRight } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { iconMap, type IconName } from "@/components/illustrations/Icons";

const { hero, trust, valueProps, audiences, steps, cta } = site.home;

export default function HomePage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-night-900 text-white">
        {/* Layered backdrop: teal glows + dotted grid + bottom fade */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(60%_60%_at_82%_-5%,rgba(20,183,143,0.22),transparent_60%),radial-gradient(45%_55%_at_-5%_10%,rgba(13,148,118,0.18),transparent_55%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 opacity-[0.06] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(75%_60%_at_50%_25%,#000,transparent)]"
        />

        <div className="container-page relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-300 ring-1 ring-brand-400/25">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              {renderHighlight(hero.title, hero.highlight)}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/70">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
                <ArrowRight />
              </ButtonLink>
              <ButtonLink
                href={hero.secondaryCta.href}
                size="lg"
                variant="outline"
              >
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-serif text-2xl font-semibold text-brand-300 sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-white/55">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="relative animate-rise"
            style={{ animationDelay: "0.1s" }}
          >
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2.75rem] bg-brand-500/10 blur-3xl"
            />
            <HeroIllustration className="mx-auto w-full max-w-md drop-shadow-2xl lg:max-w-none" />

            <FloatingChip
              className="absolute -left-3 top-10 hidden sm:flex lg:-left-6"
              label="Form I-130 verified"
            />
            <FloatingChip
              className="absolute -right-2 bottom-12 hidden sm:flex lg:-right-5"
              label="Checklist complete"
              delay="0.45s"
            />
          </div>
        </div>

        {/* Trust bar */}
        <div className="relative border-t border-white/10">
          <div className="container-page flex flex-wrap items-center justify-center gap-x-7 gap-y-3 py-5">
            {trust.items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 text-sm text-white/55"
              >
                <CheckMini />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Value props ───────── */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={valueProps.eyebrow}
            title={valueProps.title}
            subtitle={valueProps.subtitle}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {valueProps.items.map((item) => {
              const Icon = iconMap[item.icon as IconName];
              return (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-card"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-100/60 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-[0_8px_20px_-8px_rgba(12,148,118,0.7)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative mt-5 text-lg font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-ink-500">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Audiences ───────── */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={audiences.eyebrow}
            title={audiences.title}
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {audiences.cards.map((card) => (
              <article
                key={card.kind}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 to-brand-600"
                />
                <span className="inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-brand-700 ring-1 ring-brand-100">
                  {card.kind}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink-900">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {card.body}
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {card.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-ink-700">
                      <CheckDot />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Steps ───────── */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={steps.eyebrow} title={steps.title} />
          <div className="relative mt-16 grid gap-10 md:grid-cols-3">
            {/* Connector line across desktop */}
            <span
              aria-hidden
              className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent md:block"
            />
            {steps.items.map((item) => (
              <div key={item.step} className="relative">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-serif text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(12,148,118,0.8)] ring-4 ring-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-night-850 via-night-800 to-brand-900 px-7 py-14 text-center shadow-card ring-1 ring-white/10 sm:px-12 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_120%_at_82%_-10%,rgba(20,183,143,0.3),transparent_60%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(70%_80%_at_50%_50%,#000,transparent)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {cta.title}
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-brand-100 sm:text-lg">
                {cta.subtitle}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink
                  href={cta.primaryCta.href}
                  size="lg"
                  variant="secondary"
                >
                  {cta.primaryCta.label}
                  <ArrowRight />
                </ButtonLink>
                <ButtonLink
                  href={cta.secondaryCta.href}
                  size="lg"
                  className="bg-brand-600 text-white ring-1 ring-white/20 hover:bg-brand-500"
                >
                  {cta.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FloatingChip({
  label,
  className = "",
  delay = "0.3s",
}: {
  label: string;
  className?: string;
  delay?: string;
}) {
  return (
    <span
      className={`animate-rise items-center gap-2 rounded-full border border-brand-100 bg-white px-3.5 py-2 text-xs font-semibold text-ink-900 shadow-card ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-white">
        <svg viewBox="0 0 20 20" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
          <path
            d="m5 10 3 3 7-7.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {label}
    </span>
  );
}

function CheckMini() {
  return (
    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
      <svg viewBox="0 0 20 20" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
        <path
          d="m5 10 3 3 7-7.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function CheckDot() {
  return (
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
  );
}

/** Wraps the highlighted phrase of the hero title in a brand-colored span. */
function renderHighlight(title: string, highlight: string) {
  if (!highlight || !title.includes(highlight)) return title;
  const [before, after] = title.split(highlight);
  return (
    <>
      {before}
      <span className="text-brand-600">{highlight}</span>
      {after}
    </>
  );
}
