"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { findHomeBand } from "@/lib/data";
import { ButtonLink } from "./Button";

const designsBand = {
  headline: "Ready to build your dream home?",
  photo: {
    src: "/images/home-designs/ready-to-build.jpg",
    alt: "A Pine Hill home as a line drawing beside the finished exterior",
  },
};

export function FindHomeBand() {
  const pathname = usePathname();
  const isDesignsIndex = pathname === "/home-designs" || pathname === "/home-designs/";

  if (isDesignsIndex) {
    return (
      <section className="bg-linen" aria-labelledby="find-home-heading">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-16">
          <h2
            id="find-home-heading"
            className="font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-5xl"
          >
            {designsBand.headline}
          </h2>
        </div>
        <div className="relative aspect-[16/9] min-h-[16rem] w-full sm:min-h-[22rem] lg:min-h-[28rem]">
          <Image
            src={designsBand.photo.src}
            alt={designsBand.photo.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </section>
    );
  }

  const { headline, body, cta, href, photo } = findHomeBand;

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
            <h2
              id="find-home-heading"
              className="font-serif text-4xl leading-tight text-on-dark sm:text-5xl"
            >
              {headline}
            </h2>
            <p className="mt-5 max-w-md text-lg text-on-dark/90">{body}</p>
            <ButtonLink href={href} className="mt-8 self-start">
              {cta}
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
