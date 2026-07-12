/**
 * AppLogo — TalkSphere brand mark
 * A sleek outline SVG logo with a blue/purple gradient matching the brand.
 * No external image dependency; renders perfectly at any size.
 */
export const APP_NAME = "TalkSphere";

export function AppLogo({ className = "", size = 32, alt = APP_NAME }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={alt || APP_NAME}
      role="img"
      className={`shrink-0 select-none ${className}`}
      draggable={false}
    >
      <defs>
        <linearGradient id="ts-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C6FF" />
          <stop offset="100%" stopColor="#8A2BE2" />
        </linearGradient>
      </defs>

      {/* Rounded square outline */}
      <rect x="2" y="2" width="44" height="44" rx="12" stroke="url(#ts-grad)" strokeWidth="3" />

      {/* Large speech bubble */}
      <path
        d="M11 23.5C11 15 17.5 8 26.5 8C35.5 8 41 15 41 23.5C41 32 35.5 39 26.5 39C23.5 39 20.5 38 18.5 36.5L10 40L12.5 32.5C11.5 30 11 27 11 23.5Z"
        stroke="url(#ts-grad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Small overlapping speech bubble (with currentColor fill for dark mode masking) */}
      <path
        d="M25 33C25 28 29 24 34 24C39 24 43 28 43 33C43 38 39 42 34 42C32.5 42 31 41.5 29.5 40.5L24 43L25.5 38.5C25 37 25 35 25 33Z"
        fill="currentColor"
        className="text-white dark:text-[#1c1c1e]"
        stroke="url(#ts-grad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
