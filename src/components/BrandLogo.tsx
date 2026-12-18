export function BrandLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="block h-9 w-9 transition-transform duration-300 motion-safe:group-hover:-rotate-3"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      {/* Architectural t */}
      <path
        d="M12.5 8.5V23C12.5 25.2 14.1 26.5 16.5 26.5H18.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 14H17.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Terracotta 4 */}
      <path
        d="M24.5 11.5L19 20.5H26.5"
        stroke="var(--accent-primary)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 16V26.5"
        stroke="var(--accent-primary)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Terminal dot */}
      <circle cx="28" cy="9" r="1.75" fill="var(--accent-primary)" />
    </svg>
  )
}
