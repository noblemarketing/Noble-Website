import Image from "next/image";
import Link from "next/link";
import type { Home, HomeDesign } from "@/lib/data";
import { formatPrice } from "@/lib/data";
import { designPhotos, type DesignDetails } from "@/lib/designs";
import { site } from "@/lib/site";
import { ButtonLink } from "./Button";
import { ListingGallery } from "./ListingGallery";
import { ScheduleTourButton } from "./ScheduleTourButton";
import { StatusBadge } from "./StatusBadge";

export function DesignListing({
  design,
  details,
  matches,
}: {
  design: HomeDesign;
  details: DesignDetails;
  matches: Home[];
}) {
  const photos = designPhotos(design.photo, details);
  const facts = [
    { label: "Bedrooms", value: String(design.beds) },
    { label: "Baths", value: String(design.baths) },
    { label: "Square feet", value: design.sqft.toLocaleString() },
    design.garage ? { label: "Garage", value: design.garage.replace(" Garage", "") } : null,
    details.stories ? { label: "Type", value: details.stories } : null,
    details.masterFloor ? { label: "Owner's suite", value: details.masterFloor } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      <ListingGallery photos={photos} />

      <section className="bg-linen">
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-8 text-center sm:px-6 sm:pb-12 sm:pt-10">
          <p className="eyebrow text-gold">Home design</p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.12] text-primary sm:text-5xl lg:text-6xl">
            The {design.name}
          </h1>
          <p className="mt-4 text-sm text-foreground-muted sm:text-base">
            {design.beds} beds · {design.baths} baths · {design.sqft.toLocaleString()} sqft
            {design.garage ? ` · ${design.garage}` : ""}
          </p>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl text-primary sm:text-4xl">About this plan</h2>
            {details.description?.length ? (
              <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground-muted">
                {details.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-base leading-relaxed text-foreground-muted">
                The {design.name} by Pine Hill Building Co. {design.beds} bedrooms, {design.baths}{" "}
                baths, {design.sqft.toLocaleString()} square feet.
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <ScheduleTourButton>Talk to Our Team</ScheduleTourButton>
              <ButtonLink href={`tel:${site.phoneTel}`} variant="secondary" external>
                Call {site.phoneDisplay}
              </ButtonLink>
              {details.planPdf ? (
                <ButtonLink href={details.planPdf} variant="secondary" external>
                  Home Brochure
                </ButtonLink>
              ) : null}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-start border border-border bg-linen px-6 py-8 sm:px-8">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-serif text-xl text-primary">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {details.plans?.length ? (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-center gap-6">
              <h2 className="shrink-0 font-serif text-3xl uppercase tracking-[0.18em] text-primary sm:text-4xl">
                Floor plans
              </h2>
              <span className="h-px min-w-12 flex-1 bg-walnut/25" aria-hidden />
            </div>
            <div className="mt-12 grid items-start gap-10 sm:grid-cols-2 sm:gap-8">
              {details.plans.map((plan) => (
                <figure key={plan.src} className="flex flex-col items-center">
                  <div className="relative w-full overflow-hidden border border-walnut/10 bg-white shadow-[0_12px_32px_color-mix(in_srgb,var(--color-walnut)_10%,transparent)]">
                    <Image
                      src={plan.src}
                      alt={plan.alt}
                      width={plan.width}
                      height={plan.height}
                      quality={90}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="mx-auto h-auto w-full object-contain"
                    />
                  </div>
                  <figcaption className="mt-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                    {plan.label}
                  </figcaption>
                </figure>
              ))}
            </div>
            {details.planPdf ? (
              <a
                href={details.planPdf}
                className="mt-10 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold hover:text-primary"
              >
                Download the brochure
              </a>
            ) : null}
          </div>
        </section>
      ) : details.planPdf ? (
        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <a
              href={details.planPdf}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold hover:text-primary"
            >
              Download the brochure
            </a>
          </div>
        </section>
      ) : null}

      {matches.length ? (
        <section className="bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
              See this design at…
            </h2>
            <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
              {matches.map((home) => (
                <Link
                  key={home.slug}
                  href={`/available-homes/${home.slug}/`}
                  className="group block border border-border bg-background"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={home.photo.src}
                      alt={home.photo.alt}
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <StatusBadge status={home.status} />
                  </div>
                  <div className="p-4">
                    <p className="font-serif text-2xl text-primary">{home.address}</p>
                    <p className="text-sm text-foreground-muted">
                      {home.city}, {home.state}
                    </p>
                    <p className="mt-1">{formatPrice(home.price)}</p>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {home.beds} beds · {home.baths} baths
                      {home.garage ? ` · ${home.garage}` : ""}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {details.matterport ? (
        <section className="bg-linen py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="eyebrow text-gold">Walkthrough</p>
            <h2 className="mt-3 font-serif text-3xl text-primary sm:text-4xl">Step inside</h2>
            <p className="mt-4 max-w-xl text-base text-foreground-muted">
              Explore The {design.name} in 3D, from wherever you are.
            </p>
            <div className="mt-10 overflow-hidden border border-walnut/15 bg-walnut">
              <iframe
                src={details.matterport}
                title={`3D walkthrough of The ${design.name}`}
                className="h-[28rem] w-full sm:h-[40.625rem]"
                allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
