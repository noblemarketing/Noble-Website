"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { socialPhones } from "@/lib/instagram";
import { site } from "@/lib/site";

function PhoneVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.muted = true;
    const play = () => node.play().catch(() => undefined);
    play();
    node.addEventListener("canplay", play);
    return () => node.removeEventListener("canplay", play);
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover object-top"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={alt}
    />
  );
}

function Phone({
  src,
  alt,
  crop,
  video,
}: {
  src: string;
  alt: string;
  crop?: "left" | "right";
  video?: string;
}) {
  return (
    <article
      className={`relative aspect-[390/844] w-[min(16.5rem,70vw)] shrink-0 sm:w-[15.5rem] lg:w-[17rem] ${
        crop === "left" ? "lg:-ml-[9.5rem]" : ""
      } ${crop === "right" ? "lg:-mr-[9.5rem]" : ""}`}
    >
      <div
        aria-hidden
        className="absolute -left-[3px] top-[18%] h-14 w-[3px] rounded-l-sm bg-[#c8c8cc]"
      />
      <div
        aria-hidden
        className="absolute -left-[3px] top-[28%] h-10 w-[3px] rounded-l-sm bg-[#c8c8cc]"
      />
      <div
        aria-hidden
        className="absolute -right-[3px] top-[24%] h-16 w-[3px] rounded-r-sm bg-[#c8c8cc]"
      />
      <div className="absolute inset-0 rounded-[2.55rem] bg-gradient-to-br from-[#f4f4f5] via-[#a1a1aa] to-[#3f3f46] p-[2px] shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
        <div className="h-full w-full rounded-[2.45rem] bg-[#0c0c0d] p-[7px]">
          <div className="relative h-full w-full overflow-hidden rounded-[2.05rem] bg-walnut">
            {video ? (
              <PhoneVideo src={video} poster={src} alt={alt} />
            ) : (
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 640px) 60vw, 260px"
                className="object-cover object-top"
              />
            )}
            <div
              aria-hidden
              className="absolute left-1/2 top-3 z-10 h-[1.65rem] w-[6.4rem] -translate-x-1/2 rounded-full bg-black"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function InstagramFeed() {
  return (
    <section className="overflow-hidden bg-walnut py-16 sm:py-20 lg:py-24" aria-labelledby="instagram-feed-heading">
      <h2 id="instagram-feed-heading" className="sr-only">
        Follow along on Instagram
      </h2>
      <a href={site.instagram} target="_blank" rel="noreferrer" className="sr-only">
        Pine Hill Building Co. on Instagram
      </a>
      <div className="flex items-center justify-start gap-5 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:gap-6 sm:px-10 lg:justify-center lg:gap-10 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {socialPhones.map((phone, index) => (
          <Phone
            key={phone.src}
            src={phone.src}
            alt={phone.alt}
            video={"video" in phone ? phone.video : undefined}
            crop={index === 0 ? "left" : index === socialPhones.length - 1 ? "right" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
