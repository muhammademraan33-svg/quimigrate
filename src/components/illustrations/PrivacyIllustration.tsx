/** Minimalist shield + document sketch for the privacy section. */
export function PrivacyIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 300"
      fill="none"
      role="img"
      aria-label="Illustration of a protected document inside a security shield"
      className={className}
    >
      <defs>
        <linearGradient id="priv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-50)" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="priv-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-400)" />
          <stop offset="1" stopColor="var(--color-brand-600)" />
        </linearGradient>
      </defs>

      <rect x="0" y="8" width="320" height="284" rx="26" fill="url(#priv-bg)" />

      {/* Shield */}
      <path
        d="M160 46c26 14 50 18 64 18 0 0 6 78-12 116-15 31-52 50-52 50s-37-19-52-50c-18-38-12-116-12-116 14 0 38-4 64-18Z"
        fill="#ffffff"
        stroke="var(--color-brand-200)"
        strokeWidth="2"
      />

      {/* Inner document */}
      <rect x="124" y="96" width="72" height="92" rx="10" fill="var(--color-brand-50)" />
      <rect x="138" y="114" width="36" height="6" rx="3" fill="var(--color-brand-300)" />
      <rect x="138" y="130" width="44" height="5" rx="2.5" fill="var(--color-brand-200)" />
      <rect x="138" y="142" width="44" height="5" rx="2.5" fill="var(--color-brand-200)" />
      <rect x="138" y="154" width="28" height="5" rx="2.5" fill="var(--color-brand-200)" />

      {/* Lock badge */}
      <circle cx="160" cy="206" r="22" fill="url(#priv-accent)" />
      <rect x="151" y="203" width="18" height="14" rx="3" fill="#fff" />
      <path
        d="M154 203v-3a6 6 0 0 1 12 0v3"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="160" cy="209" r="2.4" fill="var(--color-brand-600)" />
    </svg>
  );
}
