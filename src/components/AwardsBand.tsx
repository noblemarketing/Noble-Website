import { awards } from "@/lib/data";

export function AwardsBand() {
  return (
    <ul className="mt-16 flex flex-wrap gap-x-5 gap-y-5" aria-label="Awards">
      {awards.map((award) => (
        <li key={`${award.year}-${award.honor}`} className="flex w-[6.75rem] flex-col items-center text-center">
          <div className="relative flex h-[5.25rem] w-[5.25rem] items-center justify-center">
            <span className="absolute inset-0 border border-gold" />
            <span className="absolute inset-[4px] border border-gold" />
            <span className="relative px-1.5">
              <span className="block font-serif text-xl leading-none text-primary">{award.year}</span>
              <span className="mt-1 block text-[0.5rem] font-semibold uppercase leading-tight tracking-[0.12em] text-foreground-muted">
                {award.name}
              </span>
            </span>
          </div>
          <p className="mt-2 text-[0.58rem] font-semibold uppercase leading-snug tracking-[0.12em] text-foreground-muted">
            {award.honor}
          </p>
        </li>
      ))}
    </ul>
  );
}
