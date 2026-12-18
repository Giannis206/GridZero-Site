import { useEffect, useId, useRef } from "react";
import { BOOKING_COPY } from "../../config/site";
import { useBooking } from "../../context/useBooking";
import { BookingFrame } from "./BookingFrame";

export function BookingModal() {
  const { isOpen, closeBooking, selectedSlot } = useBooking();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[color:rgb(20_20_20_/_0.82)] p-0 md:items-center md:p-6"
      onClick={closeBooking}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex h-[100dvh] w-full max-w-5xl flex-col bg-charcoal md:h-auto md:max-h-[92dvh]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[color:var(--hairline)] px-4 py-4 md:px-6">
          <div>
            <p className="eyebrow">Κράτηση</p>
            <h2 id={titleId} className="display mt-2 text-2xl md:text-3xl">
              {BOOKING_COPY.title}
            </h2>
            {selectedSlot && (
              <p className="mt-2 text-sm text-muted">Επιλεγμένη ώρα: {selectedSlot}</p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            className="btn-ghost min-h-11 px-3"
            onClick={closeBooking}
          >
            Κλείσιμο
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto p-4 md:p-6">
          <BookingFrame tall />
        </div>
      </div>
    </div>
  );
}
