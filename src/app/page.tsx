import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { HeroVideo } from "@/components/HeroVideo";
import { HomeSplash } from "@/components/HomeSplash";
import { ReviewsRotator } from "@/components/ReviewsRotator";
import {
  aboutBandCopy,
  aboutBandPhoto,
  availableHomes,
  communities,
  differenceCopy,
  differencePhoto,
  featuredDesigns,
  formatPrice,
  heroVideo,
  introCopy,
  introPhoto,
  landCopy,
  landPhoto,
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
  const homes = availableHomes(6);
  const designs = featuredDesigns();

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

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] lg:min-h-[40rem]">
          <Image
            src={introPhoto.src}
            alt={introPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-background px-6 py-16 sm:px-12 lg:px-20">
          <h2 className="font-serif text-3xl leading-[1.15] text-primary sm:text-5xl">
            {introCopy.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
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

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-primary sm:text-5xl">Our Communities</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-foreground-muted">
            Six neighborhoods across Lititz, Lancaster, Lebanon, and Cumberland County.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((community) => (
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
            <ButtonLink href="/communities/">View all communities</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
        <div className="flex flex-col justify-center bg-background px-6 py-16 sm:px-12 lg:px-20">
          <p className="eyebrow">Build with us</p>
          <h2 className="mt-4 font-serif text-3xl text-primary sm:text-5xl">Build On Your Land</h2>
          <p className="mt-6 max-w-xl text-lg text-foreground-muted">{landCopy}</p>
          <ButtonLink href="/build-on-your-land/" className="mt-8 self-start">
            Learn more
          </ButtonLink>
        </div>
      </section>

      <section id="inspiration-gallery" className="bg-coconut py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="scroll-mt-28 text-center font-serif text-3xl text-primary sm:text-5xl">
            Inspiration Gallery
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {rooms.map((room) => (
              <Link
                key={room.slug}
                href={`/gallery/?room=${room.slug}`}
                className="on-dark group bg-linen p-2 shadow-[0_10px_28px_color-mix(in_srgb,var(--color-walnut)_12%,transparent)] sm:p-2.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.photo.src}
                    alt={room.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-walnut/85 via-walnut/25 to-transparent" />
                  <span className="absolute bottom-3 left-3 font-serif text-lg leading-tight text-on-dark drop-shadow-[0_1px_10px_var(--color-walnut)] sm:text-xl lg:text-[1.35rem]">
                    {room.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink
              href="/gallery/"
              variant="secondary"
              className="min-h-11 px-8 text-xs uppercase tracking-[0.22em]"
            >
              View Gallery
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-primary sm:text-5xl">Featured Home Designs</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {designs.map((design) => (
              <article key={design.slug} className="flex flex-col">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={design.photo.src}
                    alt={design.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-primary">{design.name}</h3>
                <p className="mt-1 text-sm text-foreground-muted">
                  {design.beds} beds · {design.baths} baths · {design.sqft.toLocaleString()} sqft
                </p>
                <ButtonLink
                  href={`/home-designs/${design.slug}/`}
                  variant="secondary"
                  className="mt-5 self-start"
                >
                  View this design
                </ButtonLink>
              </article>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/home-designs/">Browse all 28 designs</ButtonLink>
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
