import Image from "next/image";
import { awards } from "@/lib/data";

const awardsBackdrop = {
  src: "/images/difference/awards-bg.jpg",
  alt: "The Davidson Parade Home by Pine Hill Building Co.",
};

export function AwardsSection({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-16 sm:px-6 sm:py-24">
      <Image
        src={awardsBackdrop.src}
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        className="object-cover object-[center_70%] opacity-[0.04]"
      />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.5rem]">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-foreground-muted">{body}</p>
        <AwardsBand size="featured" />
      </div>
    </section>
  );
}

export function AwardsStats() {
  return (
    <section className="border-y border-walnut/10 bg-linen px-4 py-12 sm:px-6 sm:py-16" aria-label="Awards">
      <div className="relative mx-auto max-w-6xl">
        <span
          className="pointer-events-none absolute left-0 right-0 top-[0.85em] hidden h-px bg-walnut/20 sm:block"
          aria-hidden
        />
        <ul className="grid gap-10 sm:grid-cols-4 sm:gap-0">
          {awards.map((award) => (
            <li key={`${award.year}-${award.honor}`} className="text-center">
              <p className="relative z-10 font-serif text-4xl leading-none text-primary sm:text-[2.75rem] lg:text-5xl">
                <span className="bg-linen px-3 sm:px-4">{award.year}</span>
              </p>
              <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                {award.name}
              </p>
              <p className="mx-auto mt-1 max-w-[12rem] text-[0.62rem] font-semibold uppercase leading-snug tracking-[0.12em] text-foreground-muted">
                {award.honor}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AwardsBand({
  size = "compact",
  className = "",
}: {
  size?: "compact" | "featured";
  className?: string;
}) {
  const featured = size === "featured";

  return (
    <ul
      className={
        featured
          ? `mt-12 flex w-full flex-wrap items-start justify-center gap-x-8 gap-y-10 sm:mt-14 sm:gap-x-10 ${className}`.trim()
          : `mt-10 flex w-full flex-nowrap items-start justify-center gap-x-1 sm:mt-16 sm:gap-x-5 lg:justify-start ${className}`.trim()
      }
      aria-label="Awards"
    >
      {awards.map((award) => (
        <li
          key={`${award.year}-${award.honor}`}
          className={
            featured
              ? "flex w-[8.5rem] flex-col items-center text-center sm:w-[9.5rem]"
              : "flex min-w-0 max-w-[6.75rem] flex-1 flex-col items-center text-center sm:w-[6.75rem] sm:flex-none"
          }
        >
          <div
            className={
              featured
                ? "relative flex aspect-square w-[7.25rem] items-center justify-center sm:w-[8rem]"
                : "relative flex aspect-square w-[88%] max-w-[5.25rem] items-center justify-center sm:h-[5.25rem] sm:w-[5.25rem] sm:max-w-none"
            }
          >
            <span className="absolute inset-0 border border-gold" />
            <span
              className={`absolute border border-gold ${featured ? "inset-[5px]" : "inset-[3px] sm:inset-[4px]"}`}
            />
            <span
              className={`relative flex h-full flex-col items-center justify-center ${featured ? "px-2" : "px-0.5 sm:px-1.5"}`}
            >
              <span
                className={
                  featured
                    ? "block font-serif text-2xl leading-none text-primary sm:text-3xl"
                    : "block font-serif text-[1.05rem] leading-none text-primary sm:text-xl"
                }
              >
                {award.year}
              </span>
              <span
                aria-label={award.name}
                className={
                  featured
                    ? "mt-1.5 block text-[0.55rem] font-semibold uppercase leading-[1.25] tracking-[0.12em] text-foreground-muted sm:text-[0.6rem]"
                    : "mt-0.5 block text-[0.38rem] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-foreground-muted sm:mt-1 sm:text-[0.5rem] sm:leading-tight sm:tracking-[0.12em]"
                }
              >
                {award.nameLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <p
            className={
              featured
                ? "mt-3 max-w-[9rem] text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.12em] text-foreground-muted sm:text-[0.7rem]"
                : "mt-1.5 text-[0.4rem] font-semibold uppercase leading-snug tracking-[0.08em] text-foreground-muted sm:mt-2 sm:text-[0.58rem] sm:tracking-[0.12em]"
            }
          >
            {award.honor}
          </p>
        </li>
      ))}
    </ul>
  );
}
