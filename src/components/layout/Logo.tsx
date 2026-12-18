import { SITE_NAME } from "../../config/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#arxiki"
      className="inline-flex shrink-0 items-center gap-2.5 sm:gap-3"
      aria-label={SITE_NAME}
    >
      <svg
        viewBox="0 0 36 36"
        className="h-8 w-8 sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <rect
          x="1.25"
          y="1.25"
          width="33.5"
          height="33.5"
          fill="none"
          stroke="#B87333"
          strokeWidth="1.25"
        />
        <path d="M18 1.25V34.75M1.25 18H34.75" stroke="#F5F0E8" strokeWidth="1" />
        <circle
          cx="26.5"
          cy="26.5"
          r="5"
          fill="#1A1A1A"
          stroke="#B87333"
          strokeWidth="1.35"
        />
      </svg>
      <span className="leading-none">
        <span className="block text-[0.72rem] font-semibold tracking-[0.2em] text-cream sm:text-[0.84rem] sm:tracking-[0.26em]">
          GRID ZERO
        </span>
        {!compact && (
          <span className="mt-1.5 block text-[0.62rem] font-medium tracking-[0.18em] text-muted uppercase">
            Functional Training
          </span>
        )}
      </span>
    </a>
  );
}
