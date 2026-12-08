import Image from "next/image";
import { awards } from "@/lib/data";

export function AwardsBand() {
  return (
    <section className="border-y border-border bg-background py-7 sm:py-8" aria-label="Awards">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-x-12 gap-y-6 px-4 sm:px-6 lg:px-8">
        {awards.map((award) => (
          <li key={`${award.year}-${award.name}`} className="flex w-[11rem] flex-col items-center text-center">
            <Image
              src="/images/awards/parade-of-homes.png"
              alt="Building Industry Association Parade of Homes"
              width={578}
              height={300}
              className="h-16 w-auto object-contain mix-blend-multiply sm:h-[4.5rem]"
            />
            <p className="mt-3 font-serif text-lg leading-none text-primary">{award.year}</p>
            <p className="mt-2 text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.14em] text-foreground-muted">
              {award.name}
            </p>
            <p className="mt-1 text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.14em] text-foreground-muted">
              {award.honor}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
