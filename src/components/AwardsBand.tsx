import { awards } from "@/lib/data";

export function AwardsBand() {
  return (
    <section className="border-y border-border bg-background py-7 sm:py-8" aria-label="Awards">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-x-10 gap-y-6 px-4 sm:px-6 lg:px-8">
        {awards.map((award) => (
          <li key={`${award.year}-${award.name}`} className="flex w-[9.5rem] flex-col items-center text-center">
            <div className="relative flex h-[6.25rem] w-[6.25rem] items-center justify-center">
              <span className="absolute inset-0 border border-gold" />
              <span className="absolute inset-[5px] border border-gold" />
              <span className="relative px-2">
                <span className="block font-serif text-2xl leading-none text-primary">{award.year}</span>
                <span className="mt-1.5 block text-[0.55rem] font-semibold uppercase leading-tight tracking-[0.14em] text-foreground-muted">
                  {award.name}
                </span>
              </span>
            </div>
            <p className="mt-3 text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.14em] text-foreground-muted">
              {award.honor}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
