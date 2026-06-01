"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Logo } from "@/components/illustrations/Logo";
import { ButtonLink, ArrowRight } from "@/components/Button";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 text-white transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-night-950/90 backdrop-blur-md"
          : "border-b border-white/5 bg-night-950"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-18">
        <Link href="/" aria-label="Quimigrate.AI home" className="py-2">
          <Logo priority />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-brand-400"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <ButtonLink href={site.brand.appUrl} size="md">
            Launch the app
            <ArrowRight />
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white ring-1 ring-white/20 md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            {open ? (
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-night-950 text-white md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {site.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium ${
                    active
                      ? "bg-white/10 text-brand-400"
                      : "text-white/80 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink href={site.brand.appUrl} size="lg" className="mt-2 w-full">
              Launch the app
              <ArrowRight />
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
