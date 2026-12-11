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
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:gap-16 xl:gap-24">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-gold">
            Walkthrough
          </p>
          <h2
            id="listing-reel-heading"
            className="mt-3 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]"
          >
            See it in motion
          </h2>
          <p className="mt-4 max-w-md text-base text-foreground-muted sm:text-lg">
            A look inside {address}.
          </p>
        </div>
        <figure className="w-full max-w-[22rem] justify-self-center lg:justify-self-end">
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
        </figure>
      </div>
    </section>
  );
}
