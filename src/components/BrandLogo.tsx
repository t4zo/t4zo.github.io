export function BrandLogo() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="block h-[30px] w-[30px]"
    >
      {/* Upper-left structural isometric bracket */}
      <path
        d="M16 2.5L25.5 8L20.5 10.9L16 8.3L9.5 12.1V17.5L4.5 20.4V9.2L16 2.5Z"
        fill="currentColor"
        className="transition-transform duration-300 motion-safe:group-hover:-translate-x-[0.6px] motion-safe:group-hover:-translate-y-[0.6px]"
      />
      {/* Lower-right accent isometric bracket */}
      <path
        d="M16 29.5L6.5 24L11.5 21.1L16 23.7L22.5 19.9V14.5L27.5 11.6V22.8L16 29.5Z"
        fill="var(--accent-primary)"
        className="transition-transform duration-300 motion-safe:group-hover:translate-x-[0.6px] motion-safe:group-hover:translate-y-[0.6px]"
      />
      {/* Floating center isometric core */}
      <path
        d="M16 12.7L18.9 14.35V17.65L16 19.3L13.1 17.65V14.35L16 12.7Z"
        fill="var(--accent-primary)"
        className="origin-center transition-transform duration-300 motion-safe:group-hover:scale-110"
      />
    </svg>
  )
}
