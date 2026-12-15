import Image from "next/image";
import Link from "next/link";
import { AwardsBand } from "@/components/AwardsBand";
import { ButtonLink } from "@/components/Button";
import { HeroVideo } from "@/components/HeroVideo";
import { InspirationGallery } from "@/components/InspirationGallery";
import { PlanWatermark } from "@/components/PlanWatermark";
import { InstagramFeed } from "@/components/InstagramFeed";
import { Testimonials } from "@/components/Testimonials";
import { HomeCardPhoto } from "@/components/HomeCardPhoto";
import {
  aboutBandCopy,
  aboutBandPhoto,
  aboutPage,
  designBySlug,
  differenceCopy,
  differencePhoto,
  featuredDesigns,
  formatPrice,
  heroVideo,
  introCopy,
  introPhoto,
  landCopy,
  landPhoto,
  planWatermarks,
  reviews,
} from "@/lib/data";
import { getAvailableHomes } from "@/lib/inventory";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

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

export default async function HomePage() {
  const homes = await getAvailableHomes(3);
  const designs = featuredDesigns();

  return (
    <>
      <section className="on-dark relative h-dvh w-full overflow-hidden text-on-dark">
        <HeroVideo src={heroVideo.src} poster={heroVideo.poster} label={heroVideo.alt} />
        <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
          <p className="eyebrow text-on-dark">{site.tagline}</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            Come home to something
            <br />
            <span className="whitespace-nowrap">built with care</span>
          </h1>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/available-homes/">View Available Homes</ButtonLink>
            <ButtonLink href="/home-designs/" variant="secondaryOnDark">
              Explore Home Designs
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative grid bg-background lg:grid-cols-2">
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
        <div className="relative flex flex-col justify-center overflow-visible px-6 pb-16 pt-4 sm:px-12 lg:px-20 lg:py-16">
          <PlanWatermark
            src={planWatermarks.floor}
            size="mission"
            className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-[38%]"
          />
          <div className="relative z-10">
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
            <AwardsBand />
          </div>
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
            className="mt-8 inline-flex items-center border border-gold bg-gold px-6 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-walnut transition-colors duration-200 hover:bg-gold hover:text-white"
          >
            {aboutBandCopy.cta}
          </Link>
        </div>
      </section>

      <section className="relative bg-background py-16 sm:py-24">
        <PlanWatermark
          src={planWatermarks.right}
          size="section"
          className="inset-y-10 left-4 right-0"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center eyebrow text-gold">Come take a look</p>
          <h2 className="mt-3 text-center font-serif text-3xl text-primary sm:text-5xl">
            Available Homes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-foreground-muted">
            Find move-in-ready options throughout Central Pennsylvania.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homes.map((home) => {
              const design = designBySlug(home.designSlug);
              return (
              <Link
                key={home.slug}
                href={`/available-homes/${home.slug}/`}
                className="group draw-underline-host block overflow-hidden border border-border bg-background"
              >
                <HomeCardPhoto home={home} sizes="(max-width: 1024px) 50vw, 33vw" />
                <div className="p-4">
                  {design ? (
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                      The {design.name}
                    </p>
                  ) : null}
                  <p className={`${design ? "mt-1" : ""} font-serif text-xl text-primary`}>{home.address}</p>
                  <p className="text-sm text-foreground-muted">
                    {home.city}, {home.state}
                  </p>
                  <p className="mt-2 font-semibold">{formatPrice(home.price)}</p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    {home.beds} beds · {home.baths} baths · {home.sqft.toLocaleString()} sqft
                  </p>
                  <span className="mt-3 inline-flex min-h-11 items-center self-start text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    <span className="draw-underline draw-underline-bar">View Home</span>
                  </span>
                </div>
              </Link>
            );
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/available-homes/">See All Available Homes</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-linen py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center eyebrow text-gold">Start with a plan</p>
          <h2 className="mt-3 text-center font-serif text-3xl text-primary sm:text-5xl">
            Home Designs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-foreground-muted">
            Browse the Pine Hill Building Co. plans. We&apos;ll personalize from there.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {designs.map((design) => (
              <Link
                key={design.slug}
                href={`/home-designs/${design.slug}/`}
                className="group draw-underline-host block overflow-hidden border border-border bg-background"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={design.photo.src}
                    alt={design.photo.alt}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-serif text-xl text-primary">The {design.name}</p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    {design.beds} beds · {design.baths} baths · {design.sqft.toLocaleString()} sqft
                  </p>
                  <span className="mt-3 inline-flex min-h-11 items-center self-start text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    <span className="draw-underline draw-underline-bar">View Plan</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/home-designs/">See All Home Designs</ButtonLink>
          </div>
        </div>
      </section>

      <section className="grid overflow-hidden lg:grid-cols-2">
        <div className="relative z-10 min-h-[22rem] overflow-hidden lg:min-h-[36rem]">
          <Image
            src={landPhoto.src}
            alt={landPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative overflow-visible bg-background px-6 py-16 sm:px-12 lg:px-20">
          <PlanWatermark
            src={planWatermarks.floor}
            size="section"
            className="inset-y-[-20%] -left-[20%] -right-[20%] lg:inset-y-[-8%] lg:-left-[40%] lg:right-[-8%]"
            imageClassName="origin-center lg:origin-[28%_center]"
          />
          <div className="relative z-10 flex flex-col justify-center">
            <p className="eyebrow">Build with us</p>
            <h2 className="mt-4 font-serif text-3xl text-primary sm:text-5xl">
              Ready to build your{" "}
              <span className="whitespace-nowrap italic">dream home</span>?
            </h2>
            <p className="mt-6 max-w-xl text-lg text-foreground-muted">{landCopy}</p>
            <ButtonLink href="/build-on-your-land/" className="mt-8 self-start">
              Learn more
            </ButtonLink>
          </div>
        </div>
      </section>

      <InspirationGallery />

      <section className="on-dark bg-walnut text-on-dark">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20">
            <p className="eyebrow">Why Pine Hill Building Co.</p>
            <h2 className="mt-4 font-serif text-3xl text-on-dark sm:text-5xl">
              The PHBC Difference
            </h2>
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

      <Testimonials reviews={reviews} size="page" />

      <section className="on-dark bg-evergreen text-on-dark">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[18rem] sm:min-h-[22rem] lg:min-h-[28rem]">
            <Image
              src={aboutPage.photo.src}
              alt={aboutPage.photo.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
            <p className="eyebrow">The faces behind your home</p>
            <h2 className="mt-4 font-serif text-3xl text-on-dark sm:text-4xl">Meet the Team</h2>
            <p className="mt-4 max-w-md text-base text-gold">
              Together, our team has more than 80 years of experience building homes in Central PA.
            </p>
            <ButtonLink href="/about/" className="mt-6 self-start">
              About Us
            </ButtonLink>
          </div>
        </div>
      </section>

      <InstagramFeed />

    </>
  );
}
