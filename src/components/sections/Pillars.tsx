import { PILLARS } from "../../config/site";

function PillarVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="card p-6">
        <p className="text-sm text-muted">Επίβλεψη σε πραγματικό χρόνο</p>
        <div className="mt-6 space-y-3">
          {["Στάση", "Τροχιά", "Ρυθμός", "Αναπνοή"].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between border-b border-[color:var(--hairline)] pb-3"
            >
              <span className="text-cream">{item}</span>
              <span className="text-sm text-copper">Διόρθωση τώρα</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="card p-6">
        <p className="text-sm text-muted">Η ίδια μικρή ομάδα, κάθε εβδομάδα</p>
        <div className="mt-6 grid grid-cols-5 gap-2">
          {Array.from({ length: 10 }, (_, member) => (
            <div
              key={member}
              className="flex aspect-square items-center justify-center border border-copper text-sm font-semibold text-cream"
            >
              {member + 1}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card site-grid min-h-56 p-6">
      <p className="text-sm text-muted">Ελεύθερος χώρος γύρω από κάθε κίνηση</p>
      <div className="mt-10 flex items-end justify-between gap-4">
        <div className="h-24 w-24 border border-copper" />
        <div className="h-16 w-16 border border-[color:var(--hairline)]" />
        <div className="h-20 w-20 border border-cream" />
      </div>
    </div>
  );
}

export function Pillars() {
  return (
    <>
      {PILLARS.map((pillar, index) => (
        <section
          key={pillar.id}
          id={pillar.id}
          className="section-pad border-b border-[color:var(--hairline)]"
        >
          <div
            className={`wrap grid gap-10 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <div>
              <p className="eyebrow">0{index + 2}</p>
              <h2 className="display mt-4 text-4xl md:text-5xl">{pillar.title}</h2>
              <p className="mt-6 text-lg leading-9 text-cream">{pillar.body}</p>
            </div>
            <PillarVisual index={index} />
          </div>
        </section>
      ))}
    </>
  );
}
