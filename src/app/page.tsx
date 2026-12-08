import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { HeroVideo } from "@/components/HeroVideo";
import { HomeSplash } from "@/components/HomeSplash";
import { PlanWatermark } from "@/components/PlanWatermark";
import { ReviewsRotator } from "@/components/ReviewsRotator";
import {
  aboutBandCopy,
  aboutBandPhoto,
  awards,
  availableHomes,
  communities,
  differenceCopy,
  differencePhoto,
  formatPrice,
  heroVideo,
  introCopy,
  introPhoto,
  landCopy,
  landPhoto,
  planWatermarks,
  reviews,
  rooms,
  statusLabel,
} from "@/lib/data";
import { site } from "@/lib/site";

function MarkedCopy({ text, as: Tag = "p", className }: { text: string; as?: "p" | "h2"; className?: string }) {
  const marked = text.startsWith("[placeholder]");
  const clean = text.replace(/^\[placeholder\]\s*/, "");
  return (
    <Tag className={className}>
      {marked ? <span className="placeholder-mark">placeholder</span> : null}
      {clean}
    </Tag>
  );
}

export default function HomePage() {
  const homes = availableHomes(3);
  const homepageCommunities = communities.slice(0, 3);

  return (
    <>
      <HomeSplash />
      <section className="on-dark relative min-h-[70vh] w-full text-on-dark sm:min-h-[85vh]">
        <HeroVideo src={heroVideo.src} poster={heroVideo.poster} />
        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[85vh] sm:px-6">
          <p className="eyebrow text-on-dark">{site.tagline}</p>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl leading-snug text-on-dark sm:text-4xl lg:text-5xl">
            The Best Rooms Are Filled
            <span className="mt-1 block">Long After They&apos;re Finished</span>
          </h1>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/new-homes/">View Available Homes</ButtonLink>
            <ButtonLink href="/home-designs/" variant="secondaryOnDark">
              Explore Home Designs
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative grid overflow-hidden bg-background lg:grid-cols-2">
        <PlanWatermark src={planWatermarks.floor} className="right-4 top-1/4 lg:right-10" />
        <div className="relative z-10 flex h-full p-5 sm:p-8 lg:p-10 lg:pr-6">
          <div className="relative min-h-[20rem] w-full flex-1 overflow-hidden lg:min-h-0">
            <Image
              src={introPhoto.src}
              alt={introPhoto.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="relative z-10 flex flex-col justify-center px-6 pb-16 pt-4 sm:px-12 lg:px-20 lg:py-16">
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.35em] text-gold">
            {introCopy.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.15] text-primary sm:text-5xl">
            {introCopy.headline}
          </h2>
          {introCopy.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`max-w-xl text-lg text-foreground-muted ${index === 0 ? "mt-6" : "mt-4"}`}
            >
              {paragraph}
            </p>
          ))}
          <ButtonLink href="/about/" className="mt-8 self-start">
            About Us
          </ButtonLink>
        </div>
      </section>

      <section
        className="border-y border-border bg-background py-5 sm:py-6"
        aria-label="Awards"
      >
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 sm:px-6 lg:px-8">
          {awards.map((award) => (
            <li
              key={award}
              className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted"
            >
              {award}
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark relative min-h-[70vh] w-full text-on-dark sm:min-h-[78vh]">
        <Image
          src={aboutBandPhoto.src}
          alt={aboutBandPhoto.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/40" />
        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center sm:min-h-[78vh]">
          <p className="eyebrow">{aboutBandCopy.eyebrow}</p>
          <h2 className="mt-5 font-serif text-4xl uppercase tracking-[0.06em] text-on-dark sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
            {aboutBandCopy.headline}
          </h2>
          <MarkedCopy
            text={aboutBandCopy.body}
            className="mt-6 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:text-base"
          />
          <Link
            href={aboutBandCopy.href}
            className="mt-8 inline-flex items-center border border-gold bg-gold/35 px-6 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-on-dark transition-colors duration-200 hover:bg-gold/50 hover:text-on-dark"
          >
            {aboutBandCopy.cta}
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-16 sm:py-24">
        <PlanWatermark src={planWatermarks.front} className="left-1/2 top-6 -translate-x-1/2" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-primary sm:text-5xl">Our Communities</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-foreground-muted">
            Six neighborhoods across Lititz, Lancaster, Lebanon, and Cumberland County.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homepageCommunities.map((community) => (
              <article key={community.slug} className="flex flex-col bg-surface">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={community.photo.src}
                    alt={community.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl text-primary">{community.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-foreground-muted">{community.summary}</p>
                  <ButtonLink href={`/communities/${community.slug}/`} variant="secondary" className="mt-6 self-start">
                    Browse Homes
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/communities/">Explore More Communities</ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-16 sm:py-24">
        <PlanWatermark src={planWatermarks.right} className="bottom-8 left-6 lg:left-16" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-primary sm:text-5xl">Available Homes</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homes.map((home) => (
              <Link
                key={home.slug}
                href={`/homes/${home.slug}/`}
                className="group block overflow-hidden border border-border bg-background"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={home.photo.src}
                    alt={home.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 bg-evergreen px-2 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-on-dark">
                    {statusLabel(home.status)}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-serif text-xl text-primary">{home.address}</p>
                  <p className="text-sm text-foreground-muted">
                    {home.city}, {home.state}
                  </p>
                  <p className="mt-2 font-semibold">{formatPrice(home.price)}</p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    {home.beds} beds · {home.baths} baths · {home.sqft.toLocaleString()} sqft
                  </p>
                  <span className="link mt-3 inline-flex min-h-11 items-center text-sm font-semibold">
                    View home
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/new-homes/">See all new homes</ButtonLink>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] lg:min-h-[36rem]">
          <Image
            src={landPhoto.src}
            alt={landPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative overflow-hidden bg-background px-6 py-16 sm:px-12 lg:px-20">
          <PlanWatermark src={planWatermarks.floor} className="bottom-6 right-4" />
          <div className="relative z-10 flex flex-col justify-center">
            <p className="eyebrow">Build with us</p>
            <h2 className="mt-4 font-serif text-3xl text-primary sm:text-5xl">Build On Your Land</h2>
            <p className="mt-6 max-w-xl text-lg text-foreground-muted">{landCopy}</p>
            <ButtonLink href="/build-on-your-land/" className="mt-8 self-start">
              Learn more
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="inspiration-gallery" className="bg-coconut py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="scroll-mt-28 max-w-lg font-serif text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]">
            <span className="block">Inspiration</span>
            <span className="block">Gallery</span>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-12 sm:gap-3 lg:grid-cols-4">
            {rooms.map((room) => (
              <Link
                key={room.slug}
                href={`/gallery/?room=${room.slug}`}
                className="on-dark group relative aspect-[3/4] overflow-hidden"
              >
                <Image
                  src={room.photo.src}
                  alt={room.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-evergreen/55 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0" />
                <span className="absolute inset-0 z-10 flex items-center justify-center px-3 text-center font-serif text-2xl leading-tight text-on-dark transition-colors duration-300 sm:text-3xl group-hover:text-walnut group-hover:drop-shadow-[0_2px_10px_rgba(248,246,241,0.95)] group-focus-visible:text-walnut group-focus-visible:drop-shadow-[0_2px_10px_rgba(248,246,241,0.95)]">
                  {room.label}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between gap-4">
            <Link
              href="/gallery/"
              className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted transition-colors duration-200 hover:text-gold"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="on-dark bg-walnut text-on-dark">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20">
            <p className="eyebrow">Why Pine Hill</p>
            <h2 className="mt-4 font-serif text-3xl text-on-dark sm:text-5xl">The Pine Hill Difference</h2>
            <p className="mt-6 max-w-xl text-lg text-on-dark/90">{differenceCopy}</p>
            <ButtonLink href="/the-difference/" className="mt-8 self-start">
              The Difference
            </ButtonLink>
          </div>
          <div className="relative min-h-[22rem] lg:min-h-[36rem]">
            <Image
              src={differencePhoto.src}
              alt={differencePhoto.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-primary sm:text-5xl">Reviews</h2>
          <div className="mt-12">
            <ReviewsRotator reviews={reviews} />
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/reviews/" variant="secondary">
              Read more reviews
            </ButtonLink>
          </div>
        </div>
      </section>

    </>
  );
}
