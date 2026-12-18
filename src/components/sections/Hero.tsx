import { BookingButton } from "../booking/BookingButton";
import { HERO } from "../../config/site";

export function Hero() {
  return (
    <section id="arxiki" className="relative overflow-hidden border-b border-[color:var(--hairline)]">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="wrap relative grid gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1 className="display mt-5 text-[2.35rem] sm:text-5xl lg:text-[4.15rem]">
            {HERO.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted md:text-lg">
            {HERO.subcopy}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookingButton className="w-full sm:w-auto" />
            <a href="#programma" className="btn-ghost w-full sm:w-auto">
              Δες το ωράριο
            </a>
          </div>
        </div>

        <aside className="reveal border border-[color:var(--hairline)] bg-charcoal-deep">
          <div className="border-l border-copper px-8 py-10 md:px-11 md:py-14">
            <p className="eyebrow">Χωρητικότητα</p>
            <p className="display mt-8 text-7xl leading-none text-cream md:text-8xl">
              8–10
            </p>
            <p className="mt-5 text-xl font-medium tracking-wide text-cream">
              μέλη ανά ώρα
            </p>
            <div className="mt-8 h-px w-14 bg-copper" aria-hidden="true" />
            <p className="mt-6 max-w-xs text-sm leading-7 text-muted">
              Μικρή ομάδα, προσωπική καθοδήγηση και μηδενικός συνωστισμός σε κάθε
              συνεδρία.
            </p>
          </div>
        </aside>
      </div>

      <div className="relative border-t border-[color:var(--hairline)] bg-charcoal-deep">
        <div className="wrap grid gap-6 px-5 py-6 sm:grid-cols-3 md:px-8">
          {HERO.stats.map((stat) => (
            <div key={stat.label} className="border-l border-copper pl-4">
              <p className="text-lg font-semibold text-cream">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
