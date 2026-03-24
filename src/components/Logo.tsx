export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logo-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff3355" />
          <stop offset="100%" stopColor="#cc0020" />
        </linearGradient>
        <linearGradient id="logo-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#0088cc" />
        </linearGradient>
        <filter id="logo-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer hexagonal shield */}
      <path
        d="M100 8 L178 46 L178 154 L100 192 L22 154 L22 46Z"
        fill="none"
        stroke="url(#logo-red)"
        strokeWidth="4"
      />
      {/* Inner hexagonal line */}
      <path
        d="M100 24 L166 56 L166 144 L100 176 L34 144 L34 56Z"
        fill="#0a0a0a"
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />

      {/* The "V" — main letterform, sharp & aggressive */}
      <path
        d="M60 58 L100 148 L140 58"
        fill="none"
        stroke="url(#logo-red)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#logo-glow)"
      />

      {/* Speed lines cutting through the V */}
      <line x1="48" y1="85" x2="85" y2="85" stroke="url(#logo-blue)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="52" y1="95" x2="78" y2="95" stroke="url(#logo-blue)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <line x1="56" y1="105" x2="72" y2="105" stroke="url(#logo-blue)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

      {/* Right speed lines */}
      <line x1="115" y1="85" x2="152" y2="85" stroke="url(#logo-blue)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="122" y1="95" x2="148" y2="95" stroke="url(#logo-blue)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <line x1="128" y1="105" x2="144" y2="105" stroke="url(#logo-blue)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

      {/* "S" small text under the V */}
      <text
        x="100"
        y="172"
        textAnchor="middle"
        fontFamily="Orbitron, sans-serif"
        fontSize="18"
        fontWeight="700"
        fill="url(#logo-blue)"
        letterSpacing="6"
      >
        VS
      </text>

      {/* Corner accent dots */}
      <circle cx="100" cy="16" r="3" fill="#ff1a3d" />
      <circle cx="100" cy="184" r="3" fill="#00b4ff" />
    </svg>
  );
}
