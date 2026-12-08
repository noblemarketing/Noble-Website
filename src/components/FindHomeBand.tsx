import Image from "next/image";
import Link from "next/link";
import { findHomeBand } from "@/lib/data";

export function FindHomeBand() {
  const { title, kicker, cta, href, photo } = findHomeBand;

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20" aria-labelledby="find-home-heading">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        className="scale-110 object-cover object-center blur-md brightness-110"
      />
      <div className="absolute inset-0 bg-linen/40" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden bg-walnut sm:grid-cols-[minmax(15rem,32%)_1fr]">
          <div className="flex flex-col items-center justify-center px-8 py-12 text-center text-on-dark sm:px-10 sm:py-16">
            <h2
              id="find-home-heading"
              className="font-serif text-4xl font-normal uppercase tracking-[0.22em] text-on-dark sm:text-5xl lg:text-[3.5rem]"
            >
              {title}
            </h2>
            <p className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-on-dark">{kicker}</p>
            <Link
              href={href}
              className="mt-10 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-on-dark underline decoration-on-dark/80 underline-offset-[10px] transition-colors duration-200 hover:text-gold hover:decoration-gold"
            >
              {cta}
            </Link>
          </div>
          <div className="relative min-h-[14rem] sm:min-h-[18rem] lg:min-h-[22rem]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 100vw, 70vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
