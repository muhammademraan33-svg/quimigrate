import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "@/components/illustrations/Logo";

function FooterLink({ href, label }: { href: string; label: string }) {
  const external = /^https?:\/\//.test(href);
  const className =
    "text-sm text-white/60 transition-colors hover:text-brand-400";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-auto bg-night-950 text-white">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"
      />
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              {site.footer.blurb}
            </p>
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-white">
                {site.footer.contact.title}
              </h3>
              <a
                href={`mailto:${site.footer.contact.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <rect x="2.5" y="4" width="15" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m3.5 6 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {site.footer.contact.email}
              </a>
              <p className="mt-2 text-xs text-white/45">
                {site.footer.contact.responseNote}
              </p>
            </div>
          </div>

          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-white/45">
            {site.footer.legal}
          </p>
          <p className="mt-4 text-xs text-white/45">
            © {new Date().getFullYear()} {site.brand.name}
            {site.brand.nameAccent}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
