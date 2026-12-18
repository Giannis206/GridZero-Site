import { TRAINERS } from "../../config/site";

export function Trainers() {
  return (
    <section
      id="proponites"
      className="section-pad border-b border-[color:var(--hairline)]"
    >
      <div className="wrap">
        <p className="eyebrow">Ομάδα</p>
        <h2 className="display mt-4 text-4xl md:text-5xl">Προπονητές</h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
          Η καθοδήγηση είναι προσωπική, ακόμη και μέσα στην ομάδα. Τα ονόματα και
          οι φωτογραφίες της ομάδας θα ενημερωθούν εδώ.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TRAINERS.map((trainer) => {
            const displayName = trainer.name.trim() || trainer.role;
            const monogram = trainer.monogram;

            return (
              <article key={trainer.id} className="card overflow-hidden">
                <div className="relative flex aspect-[4/5] items-end bg-charcoal site-grid p-5">
                  {trainer.photoUrl ? (
                    <img
                      src={trainer.photoUrl}
                      alt={displayName}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="display text-5xl text-copper">{monogram}</span>
                    </div>
                  )}
                  <p className="relative text-xs tracking-[0.16em] text-muted uppercase">
                    {trainer.specialty}
                  </p>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-cream">{displayName}</h3>
                  {trainer.name.trim() && (
                    <p className="mt-1 text-sm text-copper">{trainer.role}</p>
                  )}
                  <p className="mt-4 text-sm leading-7 text-muted">{trainer.focus}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
