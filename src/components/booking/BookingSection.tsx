import { BOOKING_COPY, CAPACITY_LABEL, SITE_DOMAIN } from "../../config/site";
import { useBooking } from "../../context/useBooking";
import { BookingFrame } from "./BookingFrame";

const STUDIO_FACTS = [
  { label: "Studio", value: SITE_DOMAIN },
  { label: "Ωράριο", value: "Δευτέρα – Σάββατο" },
  { label: "Χωρητικότητα", value: CAPACITY_LABEL },
] as const;

export function BookingSection() {
  const { isOpen } = useBooking();

  return (
    <section id="epikoinonia" className="section-pad">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Επικοινωνία</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              {BOOKING_COPY.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">{BOOKING_COPY.body}</p>
          </div>
          <dl className="grid border border-[color:var(--hairline)] sm:grid-cols-3">
            {STUDIO_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-[color:var(--hairline)] px-4 py-4 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
              >
                <dt className="text-xs tracking-[0.16em] text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm font-medium text-cream">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="kratisi" className="mt-10">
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
