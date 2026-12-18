export function BrandLogo() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="block h-[34px] w-[34px] transition-transform duration-300 motion-safe:group-hover:scale-105"
    >
      <rect width="32" height="32" rx="8" fill="var(--text-primary)" />
      <path
        d="M7 8.5H18.8L16.8 12.5H16.6V23.5H12.4V12.5H7V8.5Z"
        fill="var(--bg-canvas)"
      />
      <path
        d="M20.6 8.5H25.5L23.5 12.5H18.6L20.6 8.5Z"
        fill="var(--accent-primary)"
      />
    </svg>
  )
}
