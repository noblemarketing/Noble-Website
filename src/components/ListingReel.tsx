"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function ListingReel({
  src,
  poster,
  alt,
  address,
}: {
  src?: string;
  poster: string;
  alt: string;
  address: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = videoRef.current;
    if (!src || !node) return;
    node.muted = true;
    const play = () => node.play().catch(() => undefined);
    play();
    node.addEventListener("canplay", play);
    return () => node.removeEventListener("canplay", play);
  }, [src]);

  return (
    <section className="bg-linen py-16 sm:py-20" aria-labelledby="listing-reel-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-gold">
          Walkthrough
        </p>
        <h2
          id="listing-reel-heading"
          className="mt-3 text-center font-serif text-3xl text-primary sm:text-4xl"
        >
          Tour this home
        </h2>
        <figure className="mx-auto mt-10 w-full max-w-[22rem]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-walnut/10">
            {src ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={src}
                poster={poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`Walkthrough reel of ${address}`}
              />
            ) : (
              <Image src={poster} alt={alt} fill sizes="22rem" className="object-cover" />
            )}
          </div>
          <figcaption className="mt-4 text-center text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
            {address}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
