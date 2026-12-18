import { useEffect, useState } from "react";
import { BOOKING_COPY, GYM_BOOKING_URL, SITE_NAME } from "../../config/site";

type FrameStatus = "loading" | "ready" | "slow";

export function BookingFrame({ tall = false }: { tall?: boolean }) {
  const [status, setStatus] = useState<FrameStatus>("loading");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === "loading" ? "slow" : current));
    }, 7000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--hairline)] px-4 py-3">
        <p className="text-sm font-semibold text-cream">Πρόγραμμα κρατήσεων</p>
        <p className="text-xs tracking-[0.14em] text-muted uppercase">
          {SITE_NAME}
        </p>
      </div>

      <div
        className={`relative bg-charcoal-deep ${tall ? "h-[min(78vh,860px)] min-h-[540px]" : "h-[min(72vh,760px)] min-h-[480px]"}`}
      >
        {status !== "ready" && (
          <div
            className="absolute inset-0 z-10 flex flex-col gap-4 bg-charcoal-deep p-5"
            aria-live="polite"
          >
            <p className="text-sm text-muted">{BOOKING_COPY.loading}</p>
            <div className="skeleton-bar h-10 w-2/3" />
            <div className="skeleton-bar h-24 w-full" />
            <div className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-4">
              <div className="skeleton-bar min-h-20" />
              <div className="skeleton-bar min-h-20" />
              <div className="skeleton-bar min-h-20" />
              <div className="skeleton-bar hidden min-h-20 md:block" />
            </div>
          </div>
        )}

        <iframe
          title={`Κράτηση συνεδρίας ${SITE_NAME}`}
          src={GYM_BOOKING_URL}
          className="h-full w-full border-0 bg-charcoal-deep"
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setStatus("ready")}
        />
      </div>

      <p className="border-t border-[color:var(--hairline)] px-4 py-3 text-sm leading-relaxed text-muted">
        {BOOKING_COPY.fallback}
      </p>
    </div>
  );
}
