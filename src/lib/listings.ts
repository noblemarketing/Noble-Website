import type { Home } from "@/lib/data";
import type { GalleryPhoto, GalleryRoom } from "@/lib/gallery";

const img = (path: string) =>
  `https://www.phbchomes.com/wp-content/uploads/${path}`;

export type ListingPlan = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

export type ListingReelMedia = {
  src: string;
  poster?: string;
  alt?: string;
};

export type ListingDetails = {
  zip?: string;
  stories?: string;
  masterFloor?: string;
  gpsAddress?: string;
  description?: string[];
  schools?: { elementary: string; middle: string; high: string };
  gallery?: GalleryRoom[];
  plans?: ListingPlan[];
  planPdf?: string;
  /** Vertical walkthrough reel. File lives at the given src. */
  reel?: ListingReelMedia;
};

function photo(
  file: string,
  alt: string,
  width: number,
  height: number,
  caption: string,
): GalleryPhoto {
  return { src: img(`2026/01/${file}`), alt, width, height, caption };
}

function room(
  slug: string,
  label: string,
  cover: GalleryPhoto,
  photos: GalleryPhoto[],
): GalleryRoom {
  return {
    slug,
    label,
    photo: { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height },
    photos,
  };
}

const balsamGallery: GalleryRoom[] = [
  room("exterior", "Exterior", photo("2-web-or-mls-BSV-2-1024x683.jpeg", "Front exterior of 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Front exterior"), [
    photo("2-web-or-mls-BSV-2-1024x683.jpeg", "Front exterior of 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Front exterior"),
    photo("4-web-or-mls-BSV-4-1024x679.jpeg", "Covered front entry of 3 Balsam Lane by Pine Hill Building Co.", 1024, 679, "Covered front entry"),
    photo("8-web-or-mls-BSV-8-1024x682.jpeg", "Rear covered patio of 3 Balsam Lane by Pine Hill Building Co.", 1024, 682, "Rear covered patio"),
    photo("9-web-or-mls-BSV-9-1024x682.jpeg", "Side exterior of 3 Balsam Lane by Pine Hill Building Co.", 1024, 682, "Side exterior"),
    photo("10-web-or-mls-BSV-10-1024x680.jpg", "Rear covered patio with sliding doors at 3 Balsam Lane by Pine Hill Building Co.", 1024, 680, "Rear patio with sliders"),
  ]),
  room("kitchen", "Kitchen", photo("35-web-or-mls-BSV-35-1024x683.jpg", "Kitchen island at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Kitchen island"), [
    photo("35-web-or-mls-BSV-35-1024x683.jpg", "Kitchen island at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Kitchen island"),
    photo("31-web-or-mls-BSV-31-1024x683.jpg", "Kitchen range and sink at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Kitchen range"),
    photo("41-web-or-mls-BSV-41-1024x683.jpg", "Kitchen opening to the covered patio at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Kitchen to patio"),
    photo("45-web-or-mls-BSV-45-1024x683.jpg", "Scullery and pantry at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Scullery and pantry"),
  ]),
  room("living", "Living", photo("21-web-or-mls-BSV-21-1024x683.jpg", "Family room looking toward the kitchen at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Family room"), [
    photo("21-web-or-mls-BSV-21-1024x683.jpg", "Family room looking toward the kitchen at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Family room"),
    photo("25-web-or-mls-BSV-25-1024x683.jpg", "Family room fireplace at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Family room fireplace"),
    photo("15-web-or-mls-BSV-15-1024x683.jpg", "Foyer opening toward the family room at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Foyer toward family room"),
    photo("11-web-or-mls-BSV-11-1024x683.jpg", "Foyer at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Foyer"),
    photo("58-web-or-mls-BSV-58-1024x683.jpg", "Stair hall at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Stair hall"),
  ]),
  room("primary", "Primary suite", photo("79-web-or-mls-BSV-79-1024x683.jpg", "Owner's bath at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Owner's bath"), [
    photo("79-web-or-mls-BSV-79-1024x683.jpg", "Owner's bath at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Owner's bath"),
    photo("72-web-or-mls-BSV-72-1024x683.jpg", "Owner's bedroom at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Owner's bedroom"),
    photo("primary-WIC-1024x683.jpg", "Owner's walk-in closet at 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Owner's walk-in closet"),
  ]),
  room("outdoor", "Outdoor", photo("8-web-or-mls-BSV-8-1024x682.jpeg", "Rear covered patio of 3 Balsam Lane by Pine Hill Building Co.", 1024, 682, "Rear covered patio"), [
    photo("8-web-or-mls-BSV-8-1024x682.jpeg", "Rear covered patio of 3 Balsam Lane by Pine Hill Building Co.", 1024, 682, "Rear covered patio"),
    photo("10-web-or-mls-BSV-10-1024x680.jpg", "Rear covered patio looking toward the farm at 3 Balsam Lane by Pine Hill Building Co.", 1024, 680, "Patio toward the farm"),
    photo("6-web-or-mls-BSV-6-1024x683.jpeg", "Preserved farmland behind 3 Balsam Lane by Pine Hill Building Co.", 1024, 683, "Farm views behind the home"),
  ]),
];

/** Extra listing fields keyed by home slug. Balsam Lane is the first fully filled example. */
export const listingDetails: Record<string, ListingDetails> = {
  "3-balsam-lane": {
    zip: "17543",
    stories: "Two story",
    masterFloor: "Second floor",
    gpsAddress: "609 W Orange St, Lititz",
    description: [
      "The Charlotte at 3 Balsam Lane is a 5-bedroom, 4.5-bath home on a half-acre homesite in Lititz, in the Warwick School District. It sits less than one mile from the Warwick High School and Middle School campus and backs to a preserved farm.",
      "More than 3,200 square feet, with an open layout for everyday living and gathering. A stair wrapped in windows, a kitchen with a large island, walk-in pantry with optional scullery, dining, a dedicated office, and an owner's suite. Secondary bedrooms are generously sized, with a mix of private and shared baths, second-floor laundry, high ceilings, and a lot of daylight.",
    ],
    schools: {
      elementary: "Kissel Hill Elementary School",
      middle: "Warwick",
      high: "Warwick",
    },
    gallery: balsamGallery,
    plans: [
      {
        src: "/images/homes/3-balsam-lane/first-floor.png",
        alt: "First floor plan of The Charlotte at 3 Balsam Lane by Pine Hill Building Co.",
        label: "First floor · 1,709 sqft · 10' ceilings",
        width: 1186,
        height: 1186,
      },
      {
        src: "/images/homes/3-balsam-lane/second-floor.png",
        alt: "Second floor plan of The Charlotte at 3 Balsam Lane by Pine Hill Building Co.",
        label: "Second floor · 1,570 sqft · 9' ceilings",
        width: 1186,
        height: 1186,
      },
    ],
    planPdf: img("2026/01/BL-003-00-Charlotte-marketing-plan_03.10.2026.pdf"),
  },
};

export function listingBySlug(slug: string): ListingDetails {
  return listingDetails[slug] ?? {};
}

export function listingPhotos(home: Home, listing: ListingDetails): GalleryPhoto[] {
  const seen = new Set<string>();
  const photos: GalleryPhoto[] = [];
  const add = (photo: { src: string; alt: string; width: number; height: number; caption?: string }) => {
    if (seen.has(photo.src)) return;
    seen.add(photo.src);
    photos.push({
      src: photo.src,
      alt: photo.alt,
      width: photo.width,
      height: photo.height,
      caption: photo.caption ?? "",
    });
  };
  add(home.photo);
  for (const room of listing.gallery ?? []) {
    add(room.photo);
    for (const photo of room.photos) add(photo);
  }
  return photos;
}

export function listingReel(home: Home, listing: ListingDetails): {
  src?: string;
  poster: string;
  alt: string;
} {
  return {
    src: listing.reel?.src,
    poster: listing.reel?.poster ?? home.photo.src,
    alt: listing.reel?.alt ?? home.photo.alt,
  };
}
