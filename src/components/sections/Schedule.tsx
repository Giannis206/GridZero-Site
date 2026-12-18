import { useMemo, useState } from "react";
import {
  HOURS,
  WEEK_DAYS,
  slotEnd,
  slotsForDay,
  type DayKey,
} from "../../config/site";
import { BookingButton } from "../booking/BookingButton";

function todayKey(): DayKey {
  const map: DayKey[] = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  return map[new Date().getDay()] ?? "monday";
}

export function Schedule() {
  const initialDay = todayKey();
  const [day, setDay] = useState<DayKey>(
    initialDay === "sunday" ? "monday" : initialDay,
  );

  const selected = WEEK_DAYS.find((item) => item.key === day) ?? WEEK_DAYS[0];
  const slots = useMemo(() => slotsForDay(day), [day]);

  return (
    <section
      id="programma"
      className="section-pad border-b border-[color:var(--hairline)]"
    >
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Πρόγραμμα</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              Πρόγραμμα & Ωράριο
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Οι συνεδρίες κινούνται μέσα στο ωράριο λειτουργίας. Κάθε ώρα μένει
              κλειστή στα 8–10 μέλη.
            </p>
          </div>
          <BookingButton />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {HOURS.map((entry) => (
            <article key={entry.days} className="card p-6">
              <h3 className="text-lg font-semibold text-cream">{entry.days}</h3>
              <ul className="mt-4 space-y-2">
                {entry.slots.map((slot) => (
                  <li key={slot} className="text-muted">
                    {slot}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <div
            className="flex gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Ημέρες προγράμματος"
          >
            {WEEK_DAYS.map((item) => {
              const active = item.key === day;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`min-h-11 shrink-0 border px-4 text-sm font-semibold transition-colors ${
                    active
                      ? "border-copper bg-copper text-[#141414]"
                      : "border-[color:var(--hairline)] bg-transparent text-muted hover:border-copper hover:text-cream"
                  }`}
                  onClick={() => setDay(item.key)}
                >
                  <span className="md:hidden">{item.short}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="card mt-5 p-5 md:p-7" role="tabpanel">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-xl font-semibold text-cream">{selected.label}</h3>
              <p className="text-sm text-muted">
                {day === "sunday"
                  ? "Κλειστά"
                  : "Ωριαίες θέσεις · έως 8–10 μέλη"}
              </p>
            </div>

            {day === "sunday" ? (
              <p className="mt-8 text-muted">
                Την Κυριακή το studio παραμένει κλειστό. Επίλεξε άλλη ημέρα για
                να δεις διαθέσιμες ώρες.
              </p>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {slots.map((start) => {
                  const label = `${selected.label} ${start}–${slotEnd(start)}`;
                  return (
                    <BookingSlot key={start} start={start} label={label} />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingSlot({ start, label }: { start: string; label: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border border-[color:var(--hairline)] bg-charcoal px-4 py-4">
      <div>
        <p className="font-semibold text-cream">
          {start} – {slotEnd(start)}
        </p>
        <p className="mt-1 text-sm text-muted">Έως 8–10 μέλη</p>
      </div>
      <BookingButton
        className="min-h-10 px-3 text-sm"
        slotLabel={label}
      >
        Κλείσε
      </BookingButton>
    </div>
  );
}
