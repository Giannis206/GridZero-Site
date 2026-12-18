import { SITE_NAME } from "../../config/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#arxiki" className="inline-flex items-center gap-3" aria-label={SITE_NAME}>
      <span
        className="grid h-9 w-9 grid-cols-2 grid-rows-2 gap-[3px]"
        aria-hidden="true"
      >
        <span className="border border-copper" />
        <span className="border border-copper" />
        <span className="border border-copper" />
        <span className="border border-cream" />
      </span>
      <span className="leading-none">
        <span className="block text-[0.95rem] font-extrabold tracking-[0.18em] text-cream">
          GRID ZERO
        </span>
        {!compact && (
          <span className="mt-1 block text-[0.65rem] font-medium tracking-[0.16em] text-muted uppercase">
            Functional Training
          </span>
        )}
      </span>
    </a>
  );
}
