import { BOOKING_COPY } from "../../config/site";
import { useBooking } from "../../context/useBooking";
import { BookingButton } from "./BookingButton";
import { BookingFrame } from "./BookingFrame";

export function BookingSection() {
  const { isOpen } = useBooking();

  return (
    <section id="kratisi" className="section-pad">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Κράτηση</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              {BOOKING_COPY.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">{BOOKING_COPY.body}</p>
          </div>
          <div className="flex lg:justify-end">
            <BookingButton className="w-full sm:w-auto" />
          </div>
        </div>

        <div className="mt-10">
          {isOpen ? (
            <div className="card px-5 py-10 text-center text-muted">
              Το πρόγραμμα κρατήσεων είναι ανοιχτό στο παράθυρο κράτησης.
            </div>
          ) : (
            <BookingFrame />
          )}
        </div>
      </div>
    </section>
  );
}
