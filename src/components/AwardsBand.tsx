import { awards } from "@/lib/data";

export function AwardsBand() {
  return (
    <ul
      className="mt-10 flex w-full flex-nowrap items-start justify-center gap-x-1 sm:mt-16 sm:gap-x-5 lg:justify-start"
      aria-label="Awards"
    >
      {awards.map((award) => (
        <li
          key={`${award.year}-${award.honor}`}
          className="flex min-w-0 max-w-[6.75rem] flex-1 flex-col items-center text-center sm:w-[6.75rem] sm:flex-none"
        >
          <div className="relative flex aspect-square w-[88%] max-w-[5.25rem] items-center justify-center sm:h-[5.25rem] sm:w-[5.25rem] sm:max-w-none">
            <span className="absolute inset-0 border border-gold" />
            <span className="absolute inset-[3px] border border-gold sm:inset-[4px]" />
            <span className="relative px-0.5 sm:px-1.5">
              <span className="block font-serif text-[1.05rem] leading-none text-primary sm:text-xl">
                {award.year}
              </span>
              <span className="mt-0.5 block text-[0.38rem] font-semibold uppercase leading-[1.15] tracking-[0.08em] text-foreground-muted sm:mt-1 sm:text-[0.5rem] sm:leading-tight sm:tracking-[0.12em]">
                {award.name}
              </span>
            </span>
          </div>
          <p className="mt-1.5 text-[0.4rem] font-semibold uppercase leading-snug tracking-[0.08em] text-foreground-muted sm:mt-2 sm:text-[0.58rem] sm:tracking-[0.12em]">
            {award.honor}
          </p>
        </li>
      ))}
    </ul>
  );
}
