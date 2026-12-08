import Image from "next/image";
import { findHomeBand } from "@/lib/data";
import { ButtonLink } from "./Button";

export function FindHomeBand() {
  const { eyebrow, headline, photo } = findHomeBand;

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
        <div className="grid overflow-hidden bg-walnut sm:grid-cols-[minmax(18rem,44%)_1fr]">
          <div className="on-dark flex flex-col justify-center px-8 py-12 text-on-dark sm:px-10 sm:py-16">
            <p className="eyebrow text-gold">{eyebrow}</p>
            <h2
              id="find-home-heading"
              className="mt-3 font-serif text-4xl leading-tight text-on-dark sm:text-5xl"
            >
              {headline}
            </h2>
            <ButtonLink href="/contact/" className="mt-8 self-start">
              Contact Us
            </ButtonLink>
          </div>
          <div className="relative min-h-[14rem] sm:min-h-[18rem] lg:min-h-[22rem]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 100vw, 60vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
