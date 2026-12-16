import Image from "next/image";
import Link from "next/link";
import type { Community, Home, HomeDesign } from "@/lib/data";
import { formatPrice, neighboringForSaleHomes, statusLabel } from "@/lib/data";
import { listingMapEmbedSrc, listingPhotos, listingReel, type ListingDetails } from "@/lib/listings";
import { site } from "@/lib/site";
import { ButtonLink } from "./Button";
import { ListingGallery } from "./ListingGallery";
import { ListingReel } from "./ListingReel";
import { ScheduleTourButton } from "./ScheduleTourButton";
import { StatusBadge } from "./StatusBadge";

function LocationIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-6.4 7-11.3A7 7 0 0 0 5 9.7C5 14.6 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.7" r="2.2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CommunityIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 20V10.5L8 7l4 2.5V20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 20V9.5L17 7l4 2.5V20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3 20h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function HomeListing({
  home,
  design,
  community,
  listing,
}: {
  home: Home;
  design: HomeDesign | undefined;
  community: Community | null;
  listing: ListingDetails;
}) {
  const fullAddress = listing.zip
    ? `${home.address}, ${home.city}, ${home.state} ${listing.zip}`
    : `${home.address}, ${home.city}, ${home.state}`;
  const neighbors = neighboringForSaleHomes(home);
  const photos = listingPhotos(home, listing);
  const reel = listingReel(home, listing);
  const mapPoint = listing.map ?? community?.map;

  const facts = [
    { label: "Bedrooms", value: String(home.beds) },
    { label: "Baths", value: String(home.baths) },
    { label: "Square feet", value: home.sqft.toLocaleString() },
    home.garage ? { label: "Garage", value: home.garage.replace(" Garage", "") } : null,
    listing.stories ? { label: "Type", value: listing.stories } : null,
    listing.masterFloor ? { label: "Owner's suite", value: listing.masterFloor } : null,
    { label: "Status", value: statusLabel(home.status) },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      <ListingGallery photos={photos} status={home.status} />

      <section className="bg-linen">
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-8 text-center sm:px-6 sm:pb-12 sm:pt-10">
          {design ? (
            <p className="eyebrow text-gold">The {design.name}</p>
          ) : null}
          <h1 className="mt-3 font-serif text-5xl leading-[1.12] text-primary sm:text-5xl lg:text-6xl">
            {home.address}
          </h1>
          <p className="mt-4 font-serif text-2xl text-gold sm:text-3xl">{formatPrice(home.price)}</p>
          {home.openHouse ? (
            <p className="mt-4 text-sm font-semibold text-gold">{home.openHouse}</p>
          ) : null}
        </div>
      </section>

      <section className="border-b border-border bg-linen">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-center sm:gap-14 sm:px-6">
          <p className="flex items-start gap-3 text-left text-sm text-foreground sm:text-base">
            <LocationIcon />
            <span>
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">
                Location
              </span>
              <span className="mt-1 block">{fullAddress}</span>
            </span>
          </p>
          <p className="flex items-start gap-3 text-left text-sm text-foreground sm:text-base">
            <CommunityIcon />
            <span>
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">
                Community
              </span>
              {community ? (
                <Link href={`/communities/${community.slug}/`} className="mt-1 block hover:text-gold">
                  {community.name}
                </Link>
              ) : (
                <span className="mt-1 block">Listed on Available Homes</span>
              )}
            </span>
          </p>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl text-primary sm:text-4xl">About this home</h2>
            {listing.description?.length ? (
              <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground-muted">
                {listing.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-base leading-relaxed text-foreground-muted">
                {design
                  ? `The ${design.name} by Pine Hill Building Co. ${home.beds} bedrooms, ${home.baths} baths, ${home.sqft.toLocaleString()} square feet.`
                  : `${home.beds} bedrooms, ${home.baths} baths, ${home.sqft.toLocaleString()} square feet.`}
              </p>
            )}
            {design ? (
              <p className="mt-6 text-sm">
                Home design:{" "}
                <Link className="link" href={`/home-designs/${design.slug}/`}>
                  The {design.name}
                </Link>
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <ScheduleTourButton>Talk to Our Team</ScheduleTourButton>
              <ButtonLink href={`tel:${site.phoneTel}`} variant="secondary" external>
                Call {site.phoneDisplay}
              </ButtonLink>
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

      {reel.src && !listing.matterport ? (
        <ListingReel src={reel.src} poster={reel.poster} alt={reel.alt} address={home.address} />
      ) : null}

      {design || listing.plans?.length || listing.planPdf ? (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-center gap-6">
              <h2 className="shrink-0 font-serif text-3xl uppercase tracking-[0.18em] text-primary sm:text-4xl">
                Design
              </h2>
              <span className="h-px min-w-12 flex-1 bg-walnut/25" aria-hidden />
            </div>
            <p className="mt-4 max-w-xl text-sm text-foreground-muted sm:text-base">
              {design
                ? `Floor plans for The ${design.name} as built at this homesite.`
                : "Floor plans for this home."}
            </p>
            {listing.plans?.length ? (
              <div className="mt-12 grid items-start gap-10 sm:grid-cols-2 sm:gap-8">
                {listing.plans.map((plan) => (
                  <figure key={plan.src} className="flex flex-col items-center">
                    <div className="relative w-full overflow-hidden border border-walnut/10 bg-white shadow-[0_12px_32px_color-mix(in_srgb,var(--color-walnut)_10%,transparent)]">
                      <Image
                        src={plan.src}
                        alt={plan.alt}
                        width={plan.width}
                        height={plan.height}
                        className="mx-auto h-auto w-full object-contain"
                      />
                    </div>
                    <figcaption className="mt-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                      {plan.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {design ? (
                <ButtonLink href={`/home-designs/${design.slug}/`} variant="secondary">
                  View The {design.name}
                </ButtonLink>
              ) : null}
              {listing.planPdf ? (
                <a
                  href={listing.planPdf}
                  className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold hover:text-primary"
                >
                  Download the plan set
                </a>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-border bg-linen py-14 sm:py-16">
        <div
          className={`mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:gap-16 ${
            listing.schools ? "lg:grid-cols-2" : ""
          }`}
        >
            {listing.schools ? (
              <div>
                <h2 className="font-serif text-2xl text-primary sm:text-3xl">
                  {community ? `${community.name} Schools` : "Schools"}
                </h2>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      Elementary
                    </dt>
                    <dd className="mt-1 text-foreground">{listing.schools.elementary}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      Middle
                    </dt>
                    <dd className="mt-1 text-foreground">{listing.schools.middle}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      High
                    </dt>
                    <dd className="mt-1 text-foreground">{listing.schools.high}</dd>
                  </div>
                </dl>
              </div>
            ) : null}
            <div>
              <div className="overflow-hidden border border-walnut/15 bg-walnut/5">
                <iframe
                  src={listingMapEmbedSrc(fullAddress, mapPoint)}
                  title={`Map of ${fullAddress}`}
                  className="h-[18rem] w-full sm:h-[22rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              {listing.gpsAddress ? (
                <div className="mt-4">
                  <p className="text-sm text-foreground">
                    For GPS use: {listing.gpsAddress}.
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted">{fullAddress}</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(listing.gpsAddress)}`}
                    className="mt-3 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold hover:text-primary"
                  >
                    Open in Maps
                  </a>
                </div>
              ) : (
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`}
                  className="mt-4 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold hover:text-primary"
                >
                  Open in Maps
                </a>
              )}
            </div>
        </div>
      </section>

      {community && neighbors.length > 0 ? (
        <section className="bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
              Discover neighboring homes in <span className="italic">{community.name}</span>
            </h2>
            <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
              {neighbors.map((neighbor) => (
                <Link
                  key={neighbor.slug}
                  href={`/available-homes/${neighbor.slug}/`}
                  className="group block border border-border bg-background"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={neighbor.photo.src}
                      alt={neighbor.photo.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <StatusBadge status={neighbor.status} />
                  </div>
                  <div className="p-4">
                    <p className="font-serif text-2xl text-primary">{neighbor.address}</p>
                    <p className="text-sm text-foreground-muted">
                      {neighbor.city}, {neighbor.state}
                    </p>
                    <p className="mt-1">{formatPrice(neighbor.price)}</p>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {neighbor.beds} beds · {neighbor.baths} baths
                      {neighbor.garage ? ` · ${neighbor.garage}` : ""}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {listing.matterport ? (
        <section className="bg-linen py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="eyebrow text-gold">Walkthrough</p>
            <h2 className="mt-3 font-serif text-3xl text-primary sm:text-4xl">Step inside</h2>
            <p className="mt-4 max-w-xl text-base text-foreground-muted">
              Explore {home.address} in 3D, from wherever you are.
            </p>
            <div className="mt-10 overflow-hidden border border-walnut/15 bg-walnut">
              <iframe
                src={listing.matterport}
                title={`3D walkthrough of ${home.address}`}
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
