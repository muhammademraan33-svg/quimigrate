/**
 * Original, minimalist sketch of the Quimigrate.AI chat interface.
 * Generic on purpose — swap this component out for a real product
 * screenshot later by replacing it in the Home hero.
 */
export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 380"
      fill="none"
      role="img"
      aria-label="Illustration of the Quimigrate.AI chat assistant guiding a user through immigration forms"
      className={className}
    >
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-50)" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="hero-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-400)" />
          <stop offset="1" stopColor="var(--color-brand-600)" />
        </linearGradient>
      </defs>

      {/* Soft backdrop */}
      <rect x="0" y="14" width="440" height="352" rx="28" fill="url(#hero-bg)" />

      {/* Floating document card (left, behind) */}
      <g className="animate-rise" style={{ animationDelay: "0.05s" }}>
        <rect
          x="26"
          y="120"
          width="150"
          height="190"
          rx="16"
          fill="#ffffff"
          stroke="var(--color-brand-200)"
          strokeWidth="1.5"
        />
        <rect x="46" y="146" width="70" height="9" rx="4.5" fill="var(--color-brand-300)" />
        <rect x="46" y="170" width="110" height="7" rx="3.5" fill="var(--color-brand-100)" />
        <rect x="46" y="186" width="110" height="7" rx="3.5" fill="var(--color-brand-100)" />
        <rect x="46" y="202" width="78" height="7" rx="3.5" fill="var(--color-brand-100)" />
        <rect x="46" y="230" width="110" height="7" rx="3.5" fill="var(--color-brand-100)" />
        <rect x="46" y="246" width="92" height="7" rx="3.5" fill="var(--color-brand-100)" />
        <circle cx="50" cy="284" r="9" fill="var(--color-brand-100)" />
        <path
          d="m46 284 3 3 5-5.5"
          stroke="var(--color-brand-600)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Main chat panel */}
      <g className="animate-rise" style={{ animationDelay: "0.15s" }}>
        <rect
          x="150"
          y="54"
          width="262"
          height="280"
          rx="22"
          fill="#ffffff"
          stroke="var(--color-brand-200)"
          strokeWidth="1.5"
        />
        {/* Header */}
        <rect x="150" y="54" width="262" height="46" rx="22" fill="var(--color-brand-50)" />
        <rect x="150" y="80" width="262" height="20" fill="var(--color-brand-50)" />
        <circle cx="176" cy="77" r="11" fill="url(#hero-accent)" />
        <path
          d="m171 77 3.4 3.4L181 74"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="196" y="71" width="86" height="8" rx="4" fill="var(--color-brand-300)" />
        <rect x="196" y="84" width="54" height="6" rx="3" fill="var(--color-brand-100)" />

        {/* Bot bubble */}
        <rect x="170" y="120" width="150" height="42" rx="14" fill="var(--color-brand-50)" />
        <rect x="184" y="133" width="118" height="6" rx="3" fill="var(--color-brand-300)" />
        <rect x="184" y="145" width="84" height="6" rx="3" fill="var(--color-brand-200)" />

        {/* User bubble */}
        <rect x="226" y="174" width="166" height="38" rx="14" fill="url(#hero-accent)" />
        <rect x="240" y="187" width="120" height="6" rx="3" fill="#ffffff" opacity="0.95" />
        <rect x="240" y="198" width="74" height="6" rx="3" fill="#ffffff" opacity="0.7" />

        {/* Bot bubble 2 */}
        <rect x="170" y="224" width="138" height="42" rx="14" fill="var(--color-brand-50)" />
        <rect x="184" y="237" width="106" height="6" rx="3" fill="var(--color-brand-300)" />
        <rect x="184" y="249" width="68" height="6" rx="3" fill="var(--color-brand-200)" />

        {/* Input bar */}
        <rect
          x="170"
          y="288"
          width="222"
          height="30"
          rx="15"
          fill="#ffffff"
          stroke="var(--color-brand-200)"
          strokeWidth="1.5"
        />
        <rect x="184" y="300" width="120" height="6" rx="3" fill="var(--color-brand-100)" />
        <circle cx="377" cy="303" r="11" fill="url(#hero-accent)" />
        <path
          d="M373 303h8m0 0-3-3m3 3-3 3"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Floating checklist chip (top right) */}
      <g className="animate-rise" style={{ animationDelay: "0.28s" }}>
        <rect
          x="338"
          y="24"
          width="86"
          height="58"
          rx="14"
          fill="#ffffff"
          stroke="var(--color-brand-200)"
          strokeWidth="1.5"
        />
        <circle cx="356" cy="42" r="7" fill="var(--color-brand-100)" />
        <path
          d="m353 42 2.2 2.2 3.4-3.8"
          stroke="var(--color-brand-600)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="370" y="39" width="42" height="6" rx="3" fill="var(--color-brand-200)" />
        <circle cx="356" cy="64" r="7" fill="var(--color-brand-100)" />
        <path
          d="m353 64 2.2 2.2 3.4-3.8"
          stroke="var(--color-brand-600)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="370" y="61" width="32" height="6" rx="3" fill="var(--color-brand-200)" />
      </g>
    </svg>
  );
}
