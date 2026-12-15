import type { Home } from "@/lib/data";
import type { GalleryPhoto, GalleryRoom } from "@/lib/gallery";
import { listingGalleries } from "@/lib/listing-galleries";

const img = (path: string) =>
  `https://www.phbchomes.com/wp-content/uploads/${path}`;

export type ListingPlan = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

export type ListingDetails = {
  zip?: string;
  stories?: string;
  masterFloor?: string;
  gpsAddress?: string;
  map?: { lat: number; lng: number };
  description?: string[];
  schools?: { elementary: string; middle: string; high: string };
  gallery?: GalleryRoom[];
  plans?: ListingPlan[];
  planPdf?: string;
  /** Vertical walkthrough reel. File lives at the given src. */
  reel?: { src: string; poster?: string; alt?: string };
  /** Matterport 3D walkthrough URL, shown at the bottom of the listing. */
  matterport?: string;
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

function hunsickerPhoto(
  id: string,
  width: number,
  height: number,
  caption: string,
): GalleryPhoto {
  const num = id.replace(/-Copy$/, "");
  const copy = id.endsWith("-Copy") ? "-Copy" : "";
  return photo(
    `${num}-Vincent-Morgan-RE-Media_1225-Hunsicker-Rd-${num}${copy}-${width}x${height}.jpg`,
    `${caption} at 1225 Hunsicker Rd by Pine Hill Building Co.`,
    width,
    height,
    caption,
  );
}

const hunsickerShots: [string, number, number, string][] = [
  ["001", 1024, 683, "Front exterior from the street"],
  ["006", 1024, 683, "Front exterior"],
  ["011", 1024, 683, "Front exterior"],
  ["013", 1024, 683, "Front porch"],
  ["017", 1024, 683, "Garage"],
  ["018", 1024, 683, "Driveway and garage"],
  ["019", 1024, 683, "Front porch from the drive"],
  ["122", 1024, 768, "Aerial of the backyard"],
  ["022", 1024, 768, "Aerial of the homesite"],
  ["024", 1024, 683, "Foyer"],
  ["025", 1024, 683, "Foyer"],
  ["026", 1024, 683, "Home office"],
  ["027", 1024, 683, "Home office"],
  ["029", 1024, 683, "Home office"],
  ["030", 1024, 683, "Home office"],
  ["031", 1024, 683, "Entryway"],
  ["032", 1024, 683, "Toward the family room"],
  ["033", 1024, 683, "Family room"],
  ["036", 1024, 683, "Family room"],
  ["038", 1024, 683, "Family room"],
  ["041", 1024, 683, "Family room"],
  ["043", 1024, 683, "Fireplace"],
  ["044", 1024, 683, "Built-in shelves"],
  ["046", 1024, 683, "Family room"],
  ["048", 1024, 683, "Kitchen"],
  ["051", 1024, 683, "Kitchen"],
  ["054", 1024, 683, "Kitchen"],
  ["058", 1024, 683, "Kitchen"],
  ["059", 1024, 683, "Kitchen"],
  ["066", 1024, 683, "Scullery"],
  ["061", 1024, 683, "Dining room"],
  ["063", 1024, 682, "Dining room"],
  ["065", 1024, 683, "Drop zone"],
  ["067", 1024, 683, "Friends entrance through the scullery"],
  ["068", 1024, 683, "First-floor guest suite"],
  ["069", 1024, 683, "First-floor guest suite"],
  ["070", 1024, 683, "Guest bath"],
  ["072-Copy", 1024, 1536, "Powder room"],
  ["073-Copy", 1024, 683, "Stairway"],
  ["074-Copy", 1024, 683, "Stairway"],
  ["076-Copy", 1024, 683, "Second-floor hallway"],
  ["077", 1024, 683, "Owner's bedroom"],
  ["078", 1024, 683, "Owner's bedroom"],
  ["079", 1024, 683, "Owner's bedroom"],
  ["081", 1024, 683, "Owner's bedroom"],
  ["082", 1024, 683, "Owner's bedroom"],
  ["084", 1024, 683, "Owner's bath"],
  ["085", 1024, 683, "Owner's bath"],
  ["087", 1024, 683, "Owner's bath"],
  ["088", 1024, 683, "Owner's bath"],
  ["089", 1024, 683, "Owner's bath"],
  ["090", 1024, 683, "Owner's bath"],
  ["091", 1024, 683, "Owner's bath"],
  ["093", 1024, 682, "Owner's walk-in closet"],
  ["094", 1024, 683, "Bedroom 2"],
  ["096", 1024, 683, "Bathroom 2"],
  ["098", 1024, 683, "Bedroom 3"],
  ["100", 1024, 683, "Jack and Jill bath"],
  ["102", 1024, 683, "Jack and Jill bath"],
  ["103", 1024, 683, "Jack and Jill bath"],
  ["104", 1024, 683, "Bedroom 4"],
  ["107", 1024, 683, "Laundry room"],
  ["113", 1024, 683, "Patio"],
  ["116", 1024, 683, "Patio"],
];

const hunsickerPhotos = hunsickerShots.map(([id, width, height, caption]) =>
  hunsickerPhoto(id, width, height, caption),
);

const hunsickerGallery: GalleryRoom[] = [
  room("photos", "Photos", hunsickerPhotos[0], hunsickerPhotos),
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
  "1225-hunsicker-rd": {
    zip: "17601",
    stories: "Two story",
    masterFloor: "Second floor",
    description: [
      "This home was featured in the 2026 Parade of Homes. Custom built by Pine Hill Building Co. in Manheim Township, with five bedrooms and 4.5 baths. Vaulted ceilings in the dining area and the primary suite, an open main level with a family room fireplace, and a covered patio with a second fireplace. A 3-car garage.",
      "Photos are of a similar home. 1225 Hunsicker Rd will have similar finishes and selections.",
    ],
    schools: {
      elementary: "Manheim Township",
      middle: "Manheim Township",
      high: "Manheim Township",
    },
    map: { lat: 40.0924153, lng: -76.261114 },
    gallery: hunsickerGallery,
    planPdf: img("2026/01/Charleston-II.pdf"),
    matterport: "https://my.matterport.com/show/?m=eEcPN7M5VH1",
  },
  "401-jamesfield-dr": {
    zip: "17543",
    stories: "Two story",
    masterFloor: "Second floor",
    gpsAddress: "455 Snyder Rd, Lititz",
    map: { lat: 40.1235829, lng: -76.3309548 },
    description: [
      "The Charleston II in Jamesfield. Five bedrooms and 4.5 baths, with vaulted ceilings in the dining area and the primary suite. An open main level with a family room fireplace, a covered patio with a second fireplace, and a 3-car garage.",
      "Interior photos are of a similar home.",
    ],
    schools: {
      elementary: "Reidenbaugh Elementary",
      middle: "Warwick",
      high: "Warwick",
    },
    gallery: listingGalleries["401-jamesfield-dr"],
    planPdf: img("2026/06/JF-100-00-marketing-plan.pdf"),
  },
  "433-jamesfield-dr": {
    zip: "17543",
    stories: "Two story",
    masterFloor: "Second floor",
    gpsAddress: "455 Snyder Rd, Lititz",
    map: { lat: 40.1235829, lng: -76.3309548 },
    description: [
      "The Charlotte at 433 Jamesfield Drive is a 5-bedroom, 4.5-bath home with more than 3,200 square feet. An open layout for everyday living and gathering, with a stair wrapped in windows, a kitchen with a large island, walk-in pantry with optional scullery, dining, a dedicated office, and an owner's suite.",
      "Photos are of a similar home that can be viewed in another location. The homesite is still in construction, with time to make selections. Home complete by September 2026.",
    ],
    schools: {
      elementary: "Reidenbaugh Elementary",
      middle: "Warwick",
      high: "Warwick",
    },
    gallery: listingGalleries["433-jamesfield-dr"],
    planPdf: img("2026/05/JF-092-Charlotte-revised-garage-marketing-plan_04.23.2026.pdf"),
    matterport: "https://my.matterport.com/show/?m=Se8HETQ5sFp",
  },
  "837-wheatfield-ln": {
    zip: "17042",
    stories: "Two story",
    masterFloor: "Second floor",
    map: { lat: 40.3236546, lng: -76.437218 },
    description: [
      "The Charlotte model at Pinebrooke. Five bedrooms and 4.5 baths, with a two-story foyer, a dedicated office, and a flexible first-floor guest suite. An open family room, dining, and kitchen with a quartz island, a tile fireplace, and a scullery.",
      "Upstairs, a laundry room, Jack and Jill bedrooms, a private ensuite, and an owner's suite with a pineboard ceiling and a wet bath. Photos are of this model and similar finishes.",
    ],
    schools: {
      elementary: "Cornwall",
      middle: "Cornwall-Lebanon",
      high: "Cornwall-Lebanon",
    },
    gallery: listingGalleries["837-wheatfield-ln"],
    matterport: "https://my.matterport.com/show/?m=Se8HETQ5sFp",
  },
  "407-cannon-way": {
    zip: "17042",
    stories: "Two story",
    masterFloor: "Second floor",
    map: { lat: 40.274841, lng: -76.395721 },
    description: [
      "The Raleigh at The Cliffs at Iron Valley. A two-story, 4-bedroom, 2.5-bath home of about 2,505 square feet, with a 3-car garage. Nine-foot ceilings on the main level, a private office, a family room with a shiplap fireplace, and a kitchen island opening to dining.",
      "Upstairs, the owner's suite has a vaulted ceiling and a glass-and-tile shower, with laundry nearby. Three more bedrooms and a full bath. A walk-out basement.",
    ],
    schools: {
      elementary: "Cornwall",
      middle: "Cornwall-Lebanon",
      high: "Cornwall-Lebanon",
    },
    gallery: listingGalleries["407-cannon-way"],
    planPdf: img("2025/11/CL-003-00_Raleigh-marketing_10.01.2025.pdf"),
  },
  "421-cannon-way": {
    zip: "17042",
    stories: "Two story",
    masterFloor: "First floor",
    map: { lat: 40.274841, lng: -76.395721 },
    description: [
      "The Westbrooke at The Cliffs at Iron Valley. First-floor living, with a two-story foyer, a private office, a family room with a stone fireplace, dining, a kitchen with an oversized quartz island, and a scullery. The owner's suite is on the main level, with laundry and a drop zone by the 3-car garage.",
      "Upstairs, a loft with a tray ceiling, three bedrooms with large closets, and a full bath.",
    ],
    schools: {
      elementary: "Cornwall",
      middle: "Cornwall-Lebanon",
      high: "Cornwall-Lebanon",
    },
    gallery: listingGalleries["421-cannon-way"],
    planPdf: img("2026/03/CL-008-00-Westbrooke-Marketing-plan_01.12.2026.pdf"),
  },
  "11-sailfish-dr": {
    zip: "17050",
    stories: "Two story",
    masterFloor: "Second floor",
    description: [
      "11 Sailfish Drive is a custom home by Pine Hill Building Co. in Glendale Estates, Mechanicsburg. Five bedrooms, 5.5 bathrooms, and 5,674 square feet, with a 4-car garage.",
      "From the moment you enter, hardwood flooring flows throughout the home, while 10-foot ceilings and oversized windows create a bright, open atmosphere.",
      "At the heart of the home is a gourmet hickory kitchen, designed for everyday living and entertaining. Double islands provide space for meal preparation, gathering, and seating, with a custom statement hood over the range. A scullery beyond the main kitchen adds prep and storage, with pantry cabinetry that keeps the kitchen ready for entertaining.",
      "Natural light pours through oversized windows and a paneled window wall, highlighting the craftsmanship throughout the living spaces.",
      "Photos are of a similar home.",
    ],
    schools: {
      elementary: "Cumberland Valley",
      middle: "Cumberland Valley",
      high: "Cumberland Valley",
    },
    gallery: listingGalleries["11-sailfish-dr"],
    plans: [
      {
        src: "https://www.phbchomes.com/wp-content/uploads/2024/09/SL-034-00-marketing-plan_09.23.2024_Page_1.jpg",
        alt: "Floor plan of 11 Sailfish Drive by Pine Hill Building Co.",
        label: "Floor plan",
        width: 4400,
        height: 3400,
      },
      {
        src: "https://www.phbchomes.com/wp-content/uploads/2024/09/SL-034-00-marketing-plan_09.23.2024_Page_2.jpg",
        alt: "Floor plan of 11 Sailfish Drive by Pine Hill Building Co.",
        label: "Floor plan",
        width: 2200,
        height: 1700,
      },
      {
        src: "https://www.phbchomes.com/wp-content/uploads/2024/09/SL-034-00-marketing-plan_09.23.2024_Page_3.jpg",
        alt: "Floor plan of 11 Sailfish Drive by Pine Hill Building Co.",
        label: "Floor plan",
        width: 4400,
        height: 3400,
      },
      {
        src: "https://www.phbchomes.com/wp-content/uploads/2024/09/SL-034-00-marketing-plan_09.23.2024_Page_4.jpg",
        alt: "Floor plan of 11 Sailfish Drive by Pine Hill Building Co.",
        label: "Floor plan",
        width: 2200,
        height: 1700,
      },
      {
        src: "https://www.phbchomes.com/wp-content/uploads/2024/09/SL-034-00-marketing-plan_09.23.2024_Page_5.jpg",
        alt: "Floor plan of 11 Sailfish Drive by Pine Hill Building Co.",
        label: "Floor plan",
        width: 2200,
        height: 1700,
      },
    ],
    planPdf: "/brochures/The-11-Sailfish.pdf",
  },
};

export function listingBySlug(slug: string): ListingDetails {
  return listingDetails[slug] ?? {};
}

export function listingMapEmbedSrc(
  query: string,
  map?: { lat: number; lng: number },
): string {
  if (map) {
    return `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1800!2d${map.lng}!3d${map.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus`;
  }
  return `https://www.google.com/maps/embed?origin=mfe&q=${encodeURIComponent(query)}`;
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

