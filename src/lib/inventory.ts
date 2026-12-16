import { cache } from "react";
import {
  type Home,
  type HomeLayoutFeature,
  type HomeStatus,
  homes as localHomes,
} from "@/lib/data";
import { listingBySlug, type ListingDetails, type ListingPlan } from "@/lib/listings";
import { getSanityClient } from "@/sanity/client";
import { availableHomesPageQuery, homesQuery } from "@/sanity/queries";

type SanityPhoto = {
  src?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
};

type SanityHome = {
  slug?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  price?: number | null;
  status?: HomeStatus | null;
  beds?: number | null;
  baths?: number | null;
  sqft?: number | null;
  garage?: string | null;
  stories?: string | null;
  masterFloor?: string | null;
  firstFloorBedroom?: boolean | null;
  gpsAddress?: string | null;
  mapLat?: number | null;
  mapLng?: number | null;
  openHouse?: string | null;
  description?: string[] | null;
  schoolElementary?: string | null;
  schoolMiddle?: string | null;
  schoolHigh?: string | null;
  matterport?: string | null;
  reelUrl?: string | null;
  designSlug?: string | null;
  communitySlug?: string | null;
  photo?: SanityPhoto | null;
  hoverPhoto?: SanityPhoto | null;
  gallery?: SanityPhoto[] | null;
  plans?: (SanityPhoto & {label?: string | null})[] | null;
  planPdf?: string | null;
};

export type AvailableHomesPageCopy = {
  headline: string;
  lede: string;
  hero: {src: string; alt: string; width: number; height: number};
};

const DEFAULT_PAGE: AvailableHomesPageCopy = {
  headline: "Available Homes",
  lede: "Look through the Pine Hill Building Co. homes available right now in Lititz, Lancaster and Lebanon.",
  hero: {
    src: "/images/new-homes/hero.jpg",
    alt: "Pine Hill Building Co. home exterior",
    width: 1600,
    height: 900,
  },
};

function toPhoto(
  image: SanityPhoto | null | undefined,
  fallbackAlt: string,
): Home["photo"] | undefined {
  if (!image?.src) return undefined;
  return {
    src: image.src,
    alt: image.alt?.trim() || fallbackAlt,
    width: image.width || 1024,
    height: image.height || 683,
  };
}

function defined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined && value !== "";
}

function sanityToHome(doc: SanityHome): Partial<Home> & {slug: string; address: string; status: HomeStatus} | null {
  const slug = doc.slug?.trim();
  const address = doc.address?.trim();
  if (!slug || !address) return null;
  const alt = `${address} by Pine Hill Building Co.`;
  const layoutFeatures: HomeLayoutFeature[] = [];
  if (doc.firstFloorBedroom) layoutFeatures.push("first-floor-bedroom");
  const status: HomeStatus =
    doc.status === "sold" || doc.status === "under-contract" ? doc.status : "available";
  return {
    slug,
    address,
    city: doc.city?.trim() || undefined,
    state: doc.state?.trim() || undefined,
    price: doc.price ?? undefined,
    status,
    beds: doc.beds ?? undefined,
    baths: doc.baths ?? undefined,
    sqft: doc.sqft ?? undefined,
    garage: doc.garage?.trim() || undefined,
    designSlug: doc.designSlug?.trim() || undefined,
    communitySlug: doc.communitySlug?.trim() || undefined,
    photo: toPhoto(doc.photo, alt),
    openHouse: doc.openHouse?.trim() || undefined,
    hoverPhoto: toPhoto(doc.hoverPhoto, `Kitchen at ${address} by Pine Hill Building Co.`),
    layoutFeatures: layoutFeatures.length ? layoutFeatures : undefined,
  };
}

function sanityToListing(doc: SanityHome): Partial<ListingDetails> {
  const galleryPhotos = (doc.gallery ?? [])
    .map((shot) => toPhoto(shot, shot.alt || "Listing photo"))
    .filter((shot): shot is Home["photo"] => Boolean(shot));
  const gallery: ListingDetails["gallery"] = galleryPhotos.length
    ? [
        {
          slug: "photos",
          label: "Photos",
          photo: galleryPhotos[0],
          photos: galleryPhotos.map((photo) => ({...photo, caption: photo.alt})),
        },
      ]
    : undefined;
  const plans: ListingPlan[] | undefined = (doc.plans ?? [])
    .map((plan) => {
      const photo = toPhoto(plan, plan.alt || plan.label || "Floor plan");
      if (!photo) return null;
      return {
        src: photo.src,
        alt: photo.alt,
        label: plan.label?.trim() || "Floor plan",
        width: photo.width,
        height: photo.height,
      };
    })
    .filter((plan): plan is ListingPlan => Boolean(plan));
  const schools =
    doc.schoolElementary || doc.schoolMiddle || doc.schoolHigh
      ? {
          elementary: doc.schoolElementary?.trim() || "",
          middle: doc.schoolMiddle?.trim() || "",
          high: doc.schoolHigh?.trim() || "",
        }
      : undefined;
  const map =
    defined(doc.mapLat) && defined(doc.mapLng) ? {lat: doc.mapLat, lng: doc.mapLng} : undefined;
  const description = (doc.description ?? []).map((paragraph) => paragraph.trim()).filter(Boolean);

  return {
    zip: doc.zip?.trim() || undefined,
    stories: doc.stories?.trim() || undefined,
    masterFloor: doc.masterFloor?.trim() || undefined,
    gpsAddress: doc.gpsAddress?.trim() || undefined,
    map,
    description: description.length ? description : undefined,
    schools,
    gallery,
    plans: plans?.length ? plans : undefined,
    planPdf: doc.planPdf || undefined,
    matterport: doc.matterport || undefined,
    reel: doc.reelUrl ? {src: doc.reelUrl} : undefined,
  };
}

function overlayHome(
  local: Home | undefined,
  remote: Partial<Home> & {slug: string; address: string; status: HomeStatus},
): Home {
  const placeholder: Home["photo"] = {
    src: "/images/new-homes/hero.jpg",
    alt: `${remote.address} by Pine Hill Building Co.`,
    width: 1600,
    height: 900,
  };
  if (!local) {
    return {
      slug: remote.slug,
      address: remote.address,
      city: remote.city || "",
      state: remote.state || "PA",
      price: remote.price ?? 0,
      status: remote.status,
      beds: remote.beds ?? 0,
      baths: remote.baths ?? 0,
      sqft: remote.sqft ?? 0,
      garage: remote.garage,
      designSlug: remote.designSlug || "",
      communitySlug: remote.communitySlug ?? null,
      photo: remote.photo ?? placeholder,
      openHouse: remote.openHouse,
      hoverPhoto: remote.hoverPhoto,
      layoutFeatures: remote.layoutFeatures,
    };
  }
  return {
    ...local,
    address: remote.address || local.address,
    city: remote.city || local.city,
    state: remote.state || local.state,
    price: remote.price ?? local.price,
    status: remote.status,
    beds: remote.beds ?? local.beds,
    baths: remote.baths ?? local.baths,
    sqft: remote.sqft ?? local.sqft,
    garage: remote.garage || local.garage,
    designSlug: remote.designSlug || local.designSlug,
    communitySlug: remote.communitySlug ?? local.communitySlug,
    photo: remote.photo ?? local.photo,
    openHouse: remote.openHouse ?? local.openHouse,
    hoverPhoto: remote.hoverPhoto ?? local.hoverPhoto,
    layoutFeatures: remote.layoutFeatures ?? local.layoutFeatures,
  };
}

function overlayListing(slug: string, remote: Partial<ListingDetails>): ListingDetails {
  const local = listingBySlug(slug);
  return {
    ...local,
    ...Object.fromEntries(Object.entries(remote).filter(([, value]) => value !== undefined)),
    gallery: remote.gallery?.length ? remote.gallery : local.gallery,
    description: remote.description?.length ? remote.description : local.description,
    plans: remote.plans?.length ? remote.plans : local.plans,
    schools: remote.schools ?? local.schools,
    map: remote.map ?? local.map,
  };
}

const fetchSanityHomes = cache(async (): Promise<SanityHome[]> => {
  const client = getSanityClient();
  if (!client) return [];
  try {
    return (await client.fetch<SanityHome[]>(homesQuery)) ?? [];
  } catch (error) {
    console.error("Sanity homes fetch failed", error);
    return [];
  }
});

export const getInventoryHomes = cache(async (): Promise<Home[]> => {
  const remoteDocs = await fetchSanityHomes();
  const remoteHomes = remoteDocs
    .map(sanityToHome)
    .filter((home): home is NonNullable<ReturnType<typeof sanityToHome>> => Boolean(home));
  if (!remoteHomes.length) return localHomes;

  const bySlug = new Map(localHomes.map((home) => [home.slug, home]));
  for (const home of remoteHomes) {
    bySlug.set(home.slug, overlayHome(bySlug.get(home.slug), home));
  }
  const localOrder = localHomes.map((home) => home.slug);
  const extra = remoteHomes.filter((home) => !localOrder.includes(home.slug)).map((home) => home.slug);
  return [...localOrder, ...extra]
    .map((slug) => bySlug.get(slug))
    .filter((home): home is Home => Boolean(home));
});

export async function getAvailableHomes(limit = 20): Promise<Home[]> {
  const list = (await getInventoryHomes()).filter(
    (home) => home.status === "available" || home.status === "under-contract",
  );
  return list.slice(0, limit);
}

export async function getSoldHomes(): Promise<Home[]> {
  return (await getInventoryHomes()).filter((home) => home.status === "sold");
}

export async function getHomesByCommunity(slug: string): Promise<Home[]> {
  const listed = (await getInventoryHomes()).filter((home) => home.communitySlug === slug);
  return [...listed].sort((a, b) => Number(a.status === "sold") - Number(b.status === "sold"));
}

export async function getHomeBySlug(slug: string): Promise<Home | undefined> {
  return (await getInventoryHomes()).find((home) => home.slug === slug);
}

export async function getListingBySlug(slug: string): Promise<ListingDetails> {
  const remoteDocs = await fetchSanityHomes();
  const doc = remoteDocs.find((item) => item.slug === slug);
  if (!doc) return listingBySlug(slug);
  return overlayListing(slug, sanityToListing(doc));
}

export function neighboringHomes(home: Home, inventory: Home[]): Home[] {
  if (!home.communitySlug) return [];
  const listed = inventory.filter(
    (item) =>
      item.communitySlug === home.communitySlug &&
      item.slug !== home.slug &&
      (item.status === "available" || item.status === "under-contract"),
  );
  return listed.length ? listed : [];
}

export async function getAvailableHomesPageCopy(): Promise<AvailableHomesPageCopy> {
  const client = getSanityClient();
  if (!client) return DEFAULT_PAGE;
  try {
    const page = await client.fetch<{
      headline?: string | null;
      lede?: string | null;
      hero?: SanityPhoto | null;
    } | null>(availableHomesPageQuery);
    if (!page) return DEFAULT_PAGE;
    const hero = toPhoto(page.hero, DEFAULT_PAGE.hero.alt);
    return {
      headline: page.headline?.trim() || DEFAULT_PAGE.headline,
      lede: page.lede?.trim() || DEFAULT_PAGE.lede,
      hero: hero ?? DEFAULT_PAGE.hero,
    };
  } catch (error) {
    console.error("Sanity Available Homes page fetch failed", error);
    return DEFAULT_PAGE;
  }
}

