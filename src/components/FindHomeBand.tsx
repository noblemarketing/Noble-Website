"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { findHomeBand } from "@/lib/data";
import { ButtonLink } from "./Button";

const designsPhoto = {
  src: "/images/home-designs/ready-to-build.jpg",
  alt: "A Pine Hill Building Co. home as a line drawing beside the finished exterior",
};

function pathWithoutSlash(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

export function FindHomeBand() {
  const pathname = usePathname();
  const path = pathWithoutSlash(pathname);
  if (path === "/contact") return null;
  const isNewHomes = path === "/available-homes" || path.startsWith("/available-homes/");
  const isHomeDesigns = path === "/home-designs" || path.startsWith("/home-designs/");
  const useBuildPhoto =
    isHomeDesigns || path === "/build-on-your-land";
  const {
    headline,
    newHomesHeadline,
    newHomesBody,
    homeDesignsHeadline,
    body,
    cta,
    href,
    photo: defaultPhoto,
  } = findHomeBand;
  const photo = useBuildPhoto ? designsPhoto : defaultPhoto;
  const title = isNewHomes
    ? newHomesHeadline
    : isHomeDesigns
      ? homeDesignsHeadline
      : headline;
  const lede = isNewHomes ? newHomesBody : body;

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20" aria-labelledby="find-home-heading">
      <Image
        src={photo.src}
        alt={photo.alt}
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
              {title.includes("dream home") ? (
                <>
                  Ready to build your{" "}
                  <span className="whitespace-nowrap italic">dream home</span>?
                </>
              ) : (
                title
              )}
            </h2>
            <p className="mt-5 max-w-md text-lg text-on-dark/90">{lede}</p>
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
