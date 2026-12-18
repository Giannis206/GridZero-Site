import { FUNCTIONAL_TRAINING } from "../../config/site";

const MOVEMENTS = ["Σκαρφάλωμα", "Σήκωμα", "Στροφή", "Ισορροπία"];

export function FunctionalTraining() {
  return (
    <section
      id={FUNCTIONAL_TRAINING.id}
      className="section-pad border-b border-[color:var(--hairline)]"
    >
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow">Το concept</p>
          <h2 className="display mt-4 text-4xl md:text-5xl">
            {FUNCTIONAL_TRAINING.title}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {MOVEMENTS.map((movement, index) => (
              <div key={movement} className="card px-4 py-5">
                <p className="text-xs tracking-[0.18em] text-copper uppercase">
                  0{index + 1}
                </p>
                <p className="mt-3 text-lg font-semibold text-cream">{movement}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-lg leading-9 text-cream md:text-[1.2rem] md:leading-10">
          {FUNCTIONAL_TRAINING.body}
        </p>
      </div>
    </section>
  );
}
