export function BrandLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="block h-9 w-9"
    >
      {/* Arrival-inspired Heptapod variable-weight ink ring, blooms & filaments */}
      <g className="origin-center transition-transform duration-700 ease-out motion-safe:group-hover:rotate-[24deg]">
        <path
          d="M28.8 27.2C26 30.8 22.2 32.8 18 32.8C13.4 32.8 9.6 31.4 7.6 29.8C6.3 29.9 5.5 29.1 6.2 27.8C3.7 25.1 2.3 21.7 2.3 18C2.3 14.1 3.6 10.6 5.7 8.1C5.1 6.7 6 5.8 7.5 6.5C10.3 4.2 14 3 18 3C22.3 3 26.2 4.6 28.9 7.4C30.1 7.3 30.7 8 30.1 9.1C32.3 12.1 33.1 17.3 31.6 22L31 21.7C32.1 17.4 31.2 12.8 28.8 9.9C28 10.3 27.3 9.8 27.6 8.8C25.1 6.4 21.7 5.1 18 5.1C14.2 5.1 10.8 6.5 8.5 8.9C7.9 9.7 7.2 9.6 7.4 10.4C6.1 12.5 5.4 15.2 5.4 18C5.4 21.6 6.8 24.9 9.2 27.2C11.5 29.5 14.6 30.8 18 30.8C21.9 30.8 25.5 29.5 28.4 26.8L28.8 27.2Z"
          fill="currentColor"
        />
        <path
          d="M33.2 16.2C33.5 20.4 32.1 24.6 29.3 27.8"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <circle cx="3.9" cy="9.6" r="0.85" fill="currentColor" />
        <circle cx="8.4" cy="31.8" r="0.7" fill="currentColor" />
      </g>

      {/* Sculpted central t4 monogram */}
      <path
        d="M13.5 11.2L11.3 12.2V14.8H9.8V16.6H11.3V21.5C11.3 23.5 12.5 24.6 14.5 24.6C15.2 24.6 15.8 24.45 16.2 24.25L15.8 22.55C15.5 22.7 15.15 22.78 14.75 22.78C13.85 22.78 13.5 22.25 13.5 21.3V16.6H15.8V14.8H13.5V11.2Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.9 11.3L16.7 19.6V21.4H21.8V24.5H24V21.4H25.8V19.5H24V11.3H21.9ZM21.8 14.5L18.9 19.5H21.8V14.5Z"
        fill="var(--accent-primary)"
      />
    </svg>
  )
}
