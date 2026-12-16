export type HomeStatus = "available" | "under-contract" | "sold";

/** Layout tags for inventory filters — confirm against each plan. */
export type HomeLayoutFeature = "first-floor-living" | "first-floor-bedroom";

export type Home = {
  slug: string;
  address: string;
  city: string;
  state: string;
  price: number;
  status: HomeStatus;
  beds: number;
  baths: number;
  sqft: number;
  garage?: string;
  designSlug: string;
  communitySlug: string | null;
  photo: { src: string; alt: string; width: number; height: number };
  openHouse?: string;
  hoverPhoto?: { src: string; alt: string; width: number; height: number };
  layoutFeatures?: HomeLayoutFeature[];
};

export const homeLayoutFeatures: Record<string, HomeLayoutFeature[]> = {
  "3-balsam-lane": ["first-floor-living"],
  "1225-hunsicker-rd": ["first-floor-living", "first-floor-bedroom"],
  "1233-hunsicker-rd": ["first-floor-living"],
  "401-jamesfield-dr": ["first-floor-living", "first-floor-bedroom"],
  "433-jamesfield-dr": ["first-floor-living"],
  "836-wheatfield-ln": ["first-floor-bedroom"],
  "837-wheatfield-ln": ["first-floor-living"],
  "840-wheatfield-ln": ["first-floor-living"],
  "407-cannon-way": ["first-floor-living", "first-floor-bedroom"],
  "421-cannon-way": ["first-floor-bedroom"],
  "11-sailfish-dr": ["first-floor-bedroom"],
};

export function garageCars(home: Home): 2 | 3 | null {
  if (!home.garage) return null;
  if (home.garage.startsWith("3")) return 3;
  if (home.garage.startsWith("2")) return 2;
  return null;
}

export type Community = {
  slug: string;
  name: string;
  /** Shorter label for header nav; falls back to name. */
  navLabel?: string;
  /** County / market used to group Communities nav. */
  area: string;
  location: string;
  summary: string;
  /** Approximate neighborhood location for the regional map. */
  map: { lat: number; lng: number };
  photo: { src: string; alt: string; width: number; height: number };
};

export type HomeDesign = {
  slug: string;
  name: string;
  beds: number;
  baths: number;
  sqft: number;
  garage?: string;
  /** Confirm against each plan before relying on the Stories filter. */
  stories?: 1 | 2;
  masterFloor?: string;
  featured?: boolean;
  photo: { src: string; alt: string; width: number; height: number };
};

export type Review = {
  quote: string;
  attribution: string;
};

const img = (path: string) =>
  `https://www.phbchomes.com/wp-content/uploads/${path}`;

export const communities: Community[] = [
  {
    slug: "balsam-lane",
    name: "Balsam Lane",
    area: "Lancaster County",
    location: "Lititz, PA",
    summary: "Lititz, PA. Homes from $850k and up.",
    map: { lat: 40.1556, lng: -76.3116 },
    photo: {
      src: img("2026/01/Wilmington-final-rendering-600x456.jpg"),
      alt: "Pine Hill Building Co. home rendering at Balsam Lane in Lititz, Pennsylvania",
      width: 600,
      height: 456,
    },
  },
  {
    slug: "hunsicker-road",
    name: "Hunsicker Road",
    area: "Lancaster County",
    location: "Lancaster, PA",
    summary: "Lancaster, PA. $1.5M+ for lot and home.",
    map: { lat: 40.0924153, lng: -76.261114 },
    photo: {
      src: img("2025/11/HS-003-Rendering-website-600x338.jpg"),
      alt: "Pine Hill Building Co. home rendering at Hunsicker Road in Lancaster, Pennsylvania",
      width: 600,
      height: 338,
    },
  },
  {
    slug: "jamesfield",
    name: "Jamesfield",
    area: "Lancaster County",
    location: "Lititz, PA",
    summary: "Lititz, PA. Homes from $800k+.",
    map: { lat: 40.1235829, lng: -76.3309548 },
    photo: {
      src: img("2025/11/519-Cedar-Ave-600x456.jpg"),
      alt: "Pine Hill Building Co. home at Jamesfield in Lititz, Pennsylvania",
      width: 600,
      height: 456,
    },
  },
  {
    slug: "pinebrooke",
    name: "Pinebrooke",
    area: "Lebanon County",
    location: "Lebanon, PA",
    summary: "Lebanon, PA. Homes from the upper $600ks.",
    map: { lat: 40.3236546, lng: -76.437218 },
    photo: {
      src: img("2023/08/Charlotte-rendering-e1727795765127-600x456.jpg"),
      alt: "Pine Hill Building Co. Charlotte plan rendering at Pinebrooke in Lebanon, Pennsylvania",
      width: 600,
      height: 456,
    },
  },
  {
    slug: "the-cliffs-at-iron-valley",
    name: "The Cliffs at Iron Valley",
    area: "Lebanon County",
    location: "Lebanon, PA",
    summary: "Lebanon, PA.",
    map: { lat: 40.274841, lng: -76.395721 },
    photo: {
      src: img("2025/09/Hartsville-preliminary-rendering-600x455.jpg"),
      alt: "Pine Hill Building Co. Hartsville rendering at The Cliffs at Iron Valley in Lebanon, Pennsylvania",
      width: 600,
      height: 455,
    },
  },
  {
    slug: "cumberland-county-homesites",
    name: "Scattered Homesites in Cumberland County",
    navLabel: "Cumberland County Homesites",
    area: "Cumberland County",
    location: "Mechanicsburg, PA",
    summary: "Mechanicsburg, PA.",
    map: { lat: 40.2101972, lng: -77.0047276 },
    photo: {
      src: img("2024/03/8-Sailfish-Final-Rendering-600x456.jpg"),
      alt: "Pine Hill Building Co. 8 Sailfish plan rendering for Cumberland County homesites",
      width: 600,
      height: 456,
    },
  },
];

export type CommunityNavLink = { href: string; label: string };
export type CommunityNavGroup = { area: string; items: CommunityNavLink[] };

function communityNavLabel(community: Community) {
  return community.navLabel ?? community.name;
}

export const communityNavGroups: CommunityNavGroup[] = [...communities]
  .sort(
    (a, b) =>
      a.area.localeCompare(b.area) ||
      communityNavLabel(a).localeCompare(communityNavLabel(b)),
  )
  .reduce<CommunityNavGroup[]>((groups, community) => {
    const item = {
      href: `/communities/${community.slug}/`,
      label: communityNavLabel(community),
    };
    const last = groups[groups.length - 1];
    if (last && last.area === community.area) {
      last.items.push(item);
    } else {
      groups.push({ area: community.area, items: [item] });
    }
    return groups;
  }, []);

export const homes: Home[] = [
  {
    slug: "3-balsam-lane",
    address: "3 Balsam Lane",
    city: "Lititz",
    state: "PA",
    price: 1115000,
    status: "available",
    beds: 5,
    baths: 4.5,
    sqft: 3279,
    garage: "3 Car Garage",
    designSlug: "charlotte",
    communitySlug: "balsam-lane",
    photo: {
      src: img("2026/01/2-web-or-mls-BSV-2.jpeg"),
      alt: "The Charlotte by Pine Hill Building Co. at 3 Balsam Lane, Lititz, PA",
      width: 2048,
      height: 1365,
    },
  },
  {
    slug: "1225-hunsicker-rd",
    address: "1225 Hunsicker Rd",
    city: "Lancaster",
    state: "PA",
    price: 1495000,
    status: "available",
    beds: 5,
    baths: 4.5,
    sqft: 3882,
    garage: "3 Car Garage",
    designSlug: "charleston-ii",
    communitySlug: "hunsicker-road",
    photo: {
      src: img("2026/01/006-Vincent-Morgan-RE-Media_1225-Hunsicker-Rd-006.jpg"),
      alt: "The Charleston II by Pine Hill Building Co. at 1225 Hunsicker Road, Lancaster, PA",
      width: 5683,
      height: 3789,
    },
  },
  {
    slug: "1233-hunsicker-rd",
    address: "1233 Hunsicker Rd",
    city: "Lancaster",
    state: "PA",
    price: 1550000,
    status: "sold",
    beds: 4,
    baths: 3.5,
    sqft: 4040,
    garage: "3 Car Garage",
    designSlug: "palisade",
    communitySlug: "hunsicker-road",
    photo: {
      src: img("2025/11/HS-003-Rendering-website.jpg"),
      alt: "The Palisade by Pine Hill Building Co. at 1233 Hunsicker Road, Lancaster, PA",
      width: 4000,
      height: 2251,
    },
  },
  {
    slug: "401-jamesfield-dr",
    address: "401 Jamesfield Drive",
    city: "Lititz",
    state: "PA",
    price: 1595000,
    status: "sold",
    beds: 5,
    baths: 4.5,
    sqft: 3908,
    garage: "3 Car Garage",
    designSlug: "charleston-ii",
    communitySlug: "jamesfield",
    photo: {
      src: "/images/homes/401-jamesfield-dr/exterior.jpg",
      alt: "The Charleston II by Pine Hill Building Co. at 401 Jamesfield Drive, Lititz, PA",
      width: 1536,
      height: 1023,
    },
  },
  {
    slug: "433-jamesfield-dr",
    address: "433 Jamesfield Drive",
    city: "Lititz",
    state: "PA",
    price: 1199000,
    status: "available",
    beds: 5,
    baths: 4.5,
    sqft: 3279,
    garage: "2 Car Garage",
    designSlug: "charlotte",
    communitySlug: "jamesfield",
    openHouse: "Open house Saturday & Sunday 12–4",
    photo: {
      src: img("2026/05/87-web-or-mls-BSV-2.jpeg"),
      alt: "The Charlotte by Pine Hill Building Co. at 433 Jamesfield Drive, Lititz, PA",
      width: 2048,
      height: 1363,
    },
  },
  {
    slug: "836-wheatfield-ln",
    address: "836 Wheatfield Lane",
    city: "Lebanon",
    state: "PA",
    price: 724900,
    status: "sold",
    beds: 4,
    baths: 3.5,
    sqft: 3282,
    garage: "2 Car Garage",
    designSlug: "the-ashburn",
    communitySlug: "pinebrooke",
    photo: {
      src: img("2024/02/website-1.jpg"),
      alt: "The Ashburn by Pine Hill Building Co. at 836 Wheatfield Lane, Lebanon, PA",
      width: 2400,
      height: 1610,
    },
  },
  {
    slug: "837-wheatfield-ln",
    address: "837 Wheatfield Lane",
    city: "Lebanon",
    state: "PA",
    price: 1049900,
    status: "available",
    beds: 5,
    baths: 4.5,
    sqft: 3276,
    garage: "3 Car Garage",
    designSlug: "charlotte",
    communitySlug: "pinebrooke",
    openHouse: "Open house Saturday & Sunday 12–4",
    photo: {
      src: img("2025/06/Front-of-Home-2-1.jpg"),
      alt: "The Charlotte by Pine Hill Building Co. at 837 Wheatfield Lane, Lebanon, PA",
      width: 5799,
      height: 3862,
    },
  },
  {
    slug: "840-wheatfield-ln",
    address: "840 Wheatfield Lane",
    city: "Lebanon",
    state: "PA",
    price: 849900,
    status: "sold",
    beds: 5,
    baths: 4,
    sqft: 3453,
    garage: "2 Car Garage",
    designSlug: "breckenridge",
    communitySlug: "pinebrooke",
    photo: {
      src: img("2024/02/Front-of-home.jpg"),
      alt: "The Breckenridge by Pine Hill Building Co. at 840 Wheatfield Lane, Lebanon, PA",
      width: 4170,
      height: 2780,
    },
  },
  {
    slug: "407-cannon-way",
    address: "407 Cannon Way",
    city: "Lebanon",
    state: "PA",
    price: 649900,
    status: "available",
    beds: 4,
    baths: 2.5,
    sqft: 2505,
    garage: "3 Car Garage",
    designSlug: "raleigh",
    communitySlug: "the-cliffs-at-iron-valley",
    openHouse: "Open house Sunday 1–3pm",
    photo: {
      src: "/images/homes/407-cannon-way/exterior.jpg",
      alt: "The Raleigh by Pine Hill Building Co. at 407 Cannon Way, Lebanon, PA",
      width: 1440,
      height: 1016,
    },
  },
  {
    slug: "421-cannon-way",
    address: "421 Cannon Way",
    city: "Lebanon",
    state: "PA",
    price: 849900,
    status: "available",
    beds: 4,
    baths: 2.5,
    sqft: 3014,
    garage: "3 Car Garage",
    designSlug: "westbrooke",
    communitySlug: "the-cliffs-at-iron-valley",
    openHouse: "Open house Sunday 1–3pm",
    photo: {
      src: "/images/homes/421-cannon-way/aerial.jpg",
      alt: "The Westbrooke by Pine Hill Building Co. at 421 Cannon Way, Lebanon, PA",
      width: 1024,
      height: 576,
    },
  },
  {
    slug: "11-sailfish-dr",
    address: "11 Sailfish Drive",
    city: "Mechanicsburg",
    state: "PA",
    price: 1850000,
    status: "sold",
    beds: 5,
    baths: 5.5,
    sqft: 5674,
    garage: "4 Car Garage",
    designSlug: "11-sailfish",
    communitySlug: "cumberland-county-homesites",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2024/09/11-Sailfish.jpg",
      alt: "11 Sailfish Drive by Pine Hill Building Co. in Mechanicsburg, PA",
      width: 1556,
      height: 1011,
    },
  },
];

export const homeDesigns: HomeDesign[] = [
  {
    slug: "charlotte",
    name: "Charlotte",
    beds: 5,
    baths: 4.5,
    sqft: 3279,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    featured: true,
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2024/10/Charlotte-.jpg",
      alt: "The Charlotte home design by Pine Hill Building Co.",
      width: 1445,
      height: 1088,
    },
  },
  {
    slug: "charleston-ii",
    name: "Charleston II",
    beds: 5,
    baths: 4.5,
    sqft: 3882,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    featured: true,
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/01/JF-100-Front-Elevation-website-size.jpg",
      alt: "The Charleston II home design by Pine Hill Building Co.",
      width: 1640,
      height: 959,
    },
  },
  {
    slug: "raleigh",
    name: "Raleigh",
    beds: 4,
    baths: 2.5,
    sqft: 2505,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    featured: true,
    photo: {
      src: img("2020/05/Raleigh-Farmhouse.jpg"),
      alt: "The Raleigh home design by Pine Hill Building Co.",
      width: 1438,
      height: 1093,
    },
  },
  {
    slug: "westbrooke",
    name: "Westbrooke",
    beds: 4,
    baths: 2.5,
    sqft: 3014,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "First floor",
    featured: true,
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/02/Wetbrooke-Framhouse.jpg",
      alt: "The Westbrooke home design by Pine Hill Building Co.",
      width: 1448,
      height: 1086,
    },
  },
  {
    slug: "breckenridge",
    name: "Breckenridge",
    beds: 5,
    baths: 4,
    sqft: 3453,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: img("2023/08/Breckenridge-Farmhouse-.jpg"),
      alt: "The Breckenridge home design by Pine Hill Building Co.",
      width: 1433,
      height: 1098,
    },
  },
  {
    slug: "palisade",
    name: "Palisade",
    beds: 4,
    baths: 3.5,
    sqft: 4033,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2023/12/Palisade.jpg",
      alt: "The Palisade home design by Pine Hill Building Co.",
      width: 1439,
      height: 1093,
    },
  },
  {
    slug: "the-ashburn",
    name: "Ashburn",
    beds: 4,
    baths: 3.5,
    sqft: 3282,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2024/02/Ashburn-statesman-no-garage.jpg",
      alt: "The Ashburn home design by Pine Hill Building Co.",
      width: 1614,
      height: 975,
    },
  },
  {
    slug: "asheville",
    name: "Ashville",
    beds: 4,
    baths: 2.5,
    sqft: 2592,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: img("2020/05/Ashville-.jpg"),
      alt: "The Ashville home design by Pine Hill Building Co.",
      width: 1399,
      height: 1124,
    },
  },
  {
    slug: "aspen",
    name: "Aspen",
    beds: 4,
    baths: 3.5,
    sqft: 3820,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2021/06/Aspen.jpg",
      alt: "The Aspen home design by Pine Hill Building Co.",
      width: 1672,
      height: 941,
    },
  },
  {
    slug: "augusta",
    name: "Augusta",
    beds: 5,
    baths: 4.5,
    sqft: 3845,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2021/10/Augusta.jpg",
      alt: "The Augusta home design by Pine Hill Building Co.",
      width: 1444,
      height: 1089,
    },
  },
  {
    slug: "brenley",
    name: "Brenley",
    beds: 3,
    baths: 2,
    sqft: 2246,
    garage: "2 Car Garage",
    stories: 1,
    masterFloor: "First floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/08/Brenley-Artisan.jpg",
      alt: "The Brenley home design by Pine Hill Building Co.",
      width: 1536,
      height: 1024,
    },
  },
  {
    slug: "cedaridge",
    name: "Cedaridge",
    beds: 4,
    baths: 3.5,
    sqft: 4135,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: img("2022/06/Cedaridge.jpg"),
      alt: "The Cedaridge home design by Pine Hill Building Co.",
      width: 1447,
      height: 1087,
    },
  },
  {
    slug: "davidson",
    name: "Davidson",
    beds: 5,
    baths: 4.5,
    sqft: 3836,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2022/02/Davidson.jpg",
      alt: "The Davidson home design by Pine Hill Building Co.",
      width: 1419,
      height: 1108,
    },
  },
  {
    slug: "decatur",
    name: "Decatur",
    beds: 4,
    baths: 2.5,
    sqft: 2833,
    garage: "2 Car Garage",
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/02/Decatur-Farmhouse.jpg",
      alt: "The Decatur home design by Pine Hill Building Co.",
      width: 1433,
      height: 1098,
    },
  },
  {
    slug: "the-elkridge",
    name: "Elkridge",
    beds: 4,
    baths: 3.5,
    sqft: 3500,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2025/06/Elkridge.jpg",
      alt: "The Elkridge home design by Pine Hill Building Co.",
      width: 1448,
      height: 1086,
    },
  },
  {
    slug: "franklin",
    name: "Franklin",
    beds: 4,
    baths: 3.5,
    sqft: 3065,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2022/04/Franklin-Rendering-resized-FINAL.jpg",
      alt: "The Franklin home design by Pine Hill Building Co.",
      width: 2400,
      height: 1823,
    },
  },
  {
    slug: "hartsville",
    name: "Hartsville",
    beds: 4,
    baths: 3.5,
    sqft: 3187,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2021/10/Hartsville.jpg",
      alt: "The Hartsville home design by Pine Hill Building Co.",
      width: 1438,
      height: 1093,
    },
  },
  {
    slug: "huntsville",
    name: "Huntsville",
    beds: 4,
    baths: 3.5,
    sqft: 3895,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "First floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2023/02/Hunstsville-Statesman.jpg",
      alt: "The Huntsville home design by Pine Hill Building Co.",
      width: 1422,
      height: 1106,
    },
  },
  {
    slug: "mchenry",
    name: "McHenry",
    beds: 3,
    baths: 2.5,
    sqft: 3100,
    garage: "2 Car Garage",
    stories: 1,
    masterFloor: "First floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2023/09/Mchenry.jpg",
      alt: "The McHenry home design by Pine Hill Building Co.",
      width: 1471,
      height: 1069,
    },
  },
  {
    slug: "montgomery",
    name: "Montgomery",
    beds: 5,
    baths: 4.5,
    sqft: 3880,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: img("2020/09/Montgomery.jpg"),
      alt: "The Montgomery home design by Pine Hill Building Co.",
      width: 1455,
      height: 1081,
    },
  },
  {
    slug: "stillwater",
    name: "Stillwater",
    beds: 4,
    baths: 3.5,
    sqft: 3494,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "First floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/02/Stillwater-Homestead.jpg",
      alt: "The Stillwater home design by Pine Hill Building Co.",
      width: 1438,
      height: 1094,
    },
  },
  {
    slug: "stockton",
    name: "Stockton",
    beds: 4,
    baths: 3.5,
    sqft: 3950,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "First floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/08/Stockton-Statesman-Sandtone-Windows.jpg",
      alt: "The Stockton home design by Pine Hill Building Co.",
      width: 1402,
      height: 1122,
    },
  },
  {
    slug: "telluride",
    name: "Telluride",
    beds: 5,
    baths: 4,
    sqft: 3590,
    garage: "2 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/01/Telluride-Farmhouse.jpg",
      alt: "The Telluride home design by Pine Hill Building Co.",
      width: 1479,
      height: 1063,
    },
  },
  {
    slug: "wilmington",
    name: "Wilmington",
    beds: 5,
    baths: 4.5,
    sqft: 3954,
    garage: "3 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2023/02/Wilmington-Statesman.jpg",
      alt: "The Wilmington home design by Pine Hill Building Co.",
      width: 1449,
      height: 1086,
    },
  },
  {
    slug: "winston",
    name: "Winston",
    beds: 3,
    baths: 2,
    sqft: 2032,
    garage: "2 Car Garage",
    stories: 1,
    masterFloor: "First floor",
    photo: {
      src: img("2020/05/Winston-Farmhouse-.jpg"),
      alt: "The Winston home design by Pine Hill Building Co.",
      width: 1433,
      height: 1098,
    },
  },
  {
    slug: "woodville",
    name: "Woodville",
    beds: 3,
    baths: 2,
    sqft: 2475,
    stories: 1,
    masterFloor: "First floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2026/08/Woodville-Statesman.jpg",
      alt: "The Woodville home design by Pine Hill Building Co.",
      width: 1402,
      height: 1122,
    },
  },
  {
    slug: "8-sailfish",
    name: "8 Sailfish",
    beds: 5,
    baths: 5.5,
    sqft: 4517,
    garage: "4 Car Garage",
    stories: 2,
    masterFloor: "Second floor",
    photo: {
      src: "https://www.phbchomes.com/wp-content/uploads/2024/03/8-Sailfish.jpg",
      alt: "The 8 Sailfish home design by Pine Hill Building Co.",
      width: 1536,
      height: 1024,
    },
  },
];

export const reviews: Review[] = [
  {
    quote: "Great houses, highly professional staff!",
    attribution: "Dave Beiler — homeowner",
  },
  {
    quote:
      "Nicole at PHB Co. makes the home buying process easy and as stress free as you could ask for. From initial contact and well after settlement, they genuinely care about sustaining communications and ensuring their product exceeds expectations.",
    attribution: "Kelsey Byers — homeowner",
  },
  {
    quote:
      "Pine Hill has been an outstanding company for our family. They are very thorough and responsive. The house they built is beautiful and our family loves it. We would highly recommend them to anyone.",
    attribution: "Jared Smith — homeowner",
  },
  {
    quote:
      "We loved working with Pine Hill Building Co. and would highly recommend. Their work from start to finish is high quality. The team had open, responsive communication throughout the process. They were patient and helpful in selections and wonderful to work with!",
    attribution: "Robin Reiman — homeowner",
  },
  {
    quote:
      "The team at Pine Hill were great to work with. They paid attention to even the smallest details and made our build feel like a custom build. The small details and cohesiveness through the house is excellent. Highly recommend.",
    attribution: "Phillip Barnett — homeowner",
  },
  {
    quote:
      "We highly recommend Pine Hill! We worked with the team to design and build our custom home. We had a lot of customizations, detailed requests and requirements, and they brought our vision to life in a beautiful home. The process itself was seamless, and the build took almost exactly 6 months. The construction is impeccable, high-quality work, and we are thrilled with the completed project. You truly could not ask for more in a builder and team of people. The entire team is fantastic to work with; you will be in great hands with PHB.",
    attribution: "Molly Holt — homeowner",
  },
  {
    quote:
      "Can't recommend Pine Hill enough! We purchased a home that was already being built so we did not experience the building process from scratch, but we were still able to customize some items even though we came in towards the end. They were wonderful to work with and understanding of our location out-of-state until closing. The construction is high quality and the finishes are top notch. This is our third new construction home (out of six total homes we have owned) and by far the best. Most of all they are wonderful people that are very conscientious and responsive even after the sale is finalized.",
    attribution: "Amanda Davis — homeowner",
  },
  {
    quote:
      "We love our house! They helped us to make it perfect for us with every change we asked for. They always respond quickly to our questions and they step up every time we need help. I'd totally recommend Pine Hill.",
    attribution: "Gabriela Haloua — homeowner",
  },
];

export { rooms } from "./gallery";

export const planWatermarks = {
  front: "/images/homepage/plans/elevation-front.png",
  floor: "/images/homepage/plans/floor-plan.png",
  right: "/images/homepage/plans/elevation-right.png",
};

export const heroPhoto = {
  src: img("2021/06/A-exterior-1-photoshopped-1600x860.jpg"),
  alt: "Exterior of a Pine Hill Building Co. home",
  width: 1600,
  height: 860,
};

export const heroVideo = {
  src: "/videos/hero.mp4?v=6",
  poster: "/images/homepage/hero-poster.jpg?v=6",
  alt: "Pine Hill Building Co. kitchens, baths, living rooms, and a home at dusk",
};

export const introPhoto = {
  src: img("2024/02/BSV-2-home-page-1600x860.jpg"),
  alt: "Finished Pine Hill Building Co. home in Central Pennsylvania",
  width: 1600,
  height: 860,
};

export const landPhoto = {
  src: img("2023/09/1014-Valley-Crossing-Dr-Exterior-website-1600x860.jpg"),
  alt: "Pine Hill Building Co. home exterior along a landscaped lot",
  width: 1600,
  height: 860,
};

export const differencePhoto = {
  src: "/images/homepage/difference-welcome.jpg",
  alt: "Guests arriving at the evening entry of a Pine Hill Building Co. home",
  width: 1247,
  height: 832,
};

export const aboutBandPhoto = {
  src: "/images/homepage/pine-hill-living.jpg?v=2",
  alt: "Living room with arched bookcases, fireplace, and timber beams in a Pine Hill Building Co. home",
  width: 5808,
  height: 3872,
};

export const aboutBandCopy = {
  eyebrow: "Integrity. Pride. Passion.",
  headline: "Who We Are",
  body: "Pine Hill Building Company is a collaboration of experience, passion, and craftsmanship. We believe that if you take the time to build a home with innovative design and thoughtful floor plans, it will be embraced and loved for generations to come.",
  cta: "Explore Our Story",
  href: "/about/",
};

export const aboutPage = {
  hero: {
    src: "/images/about/hero.jpg",
    alt: "Exterior of a Pine Hill Building Co. home at dusk",
    width: 1600,
    height: 860,
  },
  eyebrow: "A local, hometown builder",
  title: "About Us",
  lede: "Built on experience, passion, and a simple belief.",
  body: [
    "Pine Hill Building Co. was built on experience, passion and a simple belief: when you take the time to get the design and floorplan right, you create a home that’s truly embraced and loved.",
    "People often ask why they should choose Pine Hill Building Co. over other area builders. Our answer is simple. We’re a local, hometown builder who takes pride in our work and our community. Together, our team has more than 80 years of experience building homes in Central PA.",
    "Every home we build has to look good, feel good and be a place we’d want to live with our own families. We value the relationship we build with each homeowner and make the whole process personal, from choosing your home and location, through construction, all the way to the day we proudly hand you the keys.",
  ],
  closer: "When you build with Pine Hill Building Co., you become family.",
  photo: {
    src: "/images/about/who-we-are-team.jpg",
    alt: "The Pine Hill Building Co. team standing in front of a home they built",
    width: 1022,
    height: 610,
  },
  awardsEyebrow: "Recognition",
  awardsTitle: "Award-winning homes",
  awardsBody: "Parade of Homes and Fulton Bank honors for homes built across Central PA.",
};

export const aboutTeam = [
  { name: "Michael Garman", title: "President", slug: "michael-garman" },
  { name: "Becky Garman", title: "", slug: "becky-garman" },
  { name: "Charles Sensenig", title: "Partner & Director of Operations", slug: "charles-sensenig" },
  { name: "Matthew Garman", title: "Partner & Construction Manager", slug: "matthew-garman" },
  { name: "Nicole Enck", title: "Sales Manager", slug: "nicole-enck" },
  { name: "Jake Garman", title: "", slug: "jake-garman" },
  { name: "Paul Commero", title: "Home Designer", slug: "paul-commero" },
  { name: "Justin Brenneman", title: "Estimating & Purchasing", slug: "justin-brenneman" },
];

export const personalChoicesPage = {
  heroLeft: {
    src: img("2020/09/SL-029-Aspen-Kitchen-1-1024x683.jpg"),
    alt: "Kitchen in a Pine Hill Building Co. home",
    width: 1024,
    height: 683,
  },
  titlePhoto: {
    src: img("2020/09/Foyer-2-1024x1536.jpg"),
    alt: "Foyer in a Pine Hill Building Co. home",
    width: 1024,
    height: 1536,
  },
  headline: "[placeholder] The details that make it yours.",
  cta: "Talk with Nicole",
  href: "/contact/",
  bandPhoto: {
    src: img("2020/09/Family-Room-1-1024x683.jpg"),
    alt: "Family room in a Pine Hill Building Co. home",
    width: 1024,
    height: 683,
  },
  selectionsLabel: "Finishes that make it yours",
  selectionsCaption: "Kitchens, baths and living spaces.",
  selections: [
    {
      src: img("2020/09/LB-060-Aspen-1024x683.jpg"),
      alt: "Bathroom finishes in a Pine Hill Building Co. home",
      width: 1024,
      height: 683,
    },
    {
      src: "/images/homepage/pine-hill-living.jpg?v=2",
      alt: "Living finishes in a Pine Hill Building Co. home",
      width: 5808,
      height: 3872,
    },
    {
      src: img("2020/09/SL-029-Aspen-Kitchen-1-1024x683.jpg"),
      alt: "Kitchen finishes in a Pine Hill Building Co. home",
      width: 1024,
      height: 683,
    },
  ],
  quote:
    "We loved working with Pine Hill Building Co. and would highly recommend. Their work from start to finish is high quality.",
  attribution: "Robin Reiman — homeowner",
};

export const contactPage = {
  eyebrow: "Contact Us",
  title: "Let's talk about your home",
  lede: "Call, email, or send a note. We'll help you find the right next step.",
  hero: {
    src: "/images/homepage/difference-welcome.jpg",
    alt: "Guests arriving at the evening entry of a Pine Hill Building Co. home",
    width: 1247,
    height: 832,
  },
  detailsEyebrow: "Get in touch",
  detailsTitle: "We're here when you're ready",
  detailsBody:
    "Whether you're looking at an available home, a plan, or land you already own, the team at Pine Hill Building Co. would like to hear from you.",
  formTitle: "Send a note",
  teamEyebrow: "Our team",
  teamTitle: "The faces behind your home",
  teamBody: "When you build with Pine Hill Building Co., you become family.",
  teamCta: "Meet the Team",
  teamHref: "/about/",
  teamPhoto: {
    src: "/images/about/who-we-are-team.jpg",
    alt: "The Pine Hill Building Co. team standing in front of a home they built",
    width: 1022,
    height: 610,
  },
  awardsEyebrow: "Recognition",
  awardsTitle: "Award-winning homes",
  awardsBody: "Parade of Homes and Fulton Bank honors for homes built across Central PA.",
};

export const findHomeBand = {
  headline: "Ready to build your dream home?",
  newHomesHeadline: "Found one you like?",
  newHomesBody:
    "Let's talk it through. We'll walk you through this home, the homesite, and what comes next.",
  homeDesignsHeadline: "Found a plan you keep coming back to?",
  body: "Not sure which one fits? Let's talk it through. Sometimes the right plan is two of them, combined.",
  cta: "Talk to Our Team",
  href: "/contact/",
  photo: {
    src: "/images/homepage/find-home.jpg?v=2",
    alt: "Open kitchen, dining, and living space in a Pine Hill Building Co. home",
    width: 1024,
    height: 683,
  },
};

export const homeDesignsHowItWorks = {
  title: "How It Works",
  steps: [
    {
      number: "01",
      title: "Browse",
      body: "Look through the plans. Notice which ones you keep coming back to.",
    },
    {
      number: "02",
      title: "Choose",
      body: "Pick a favorite, or a few. We'll walk through them with you.",
    },
    {
      number: "03",
      title: "Personalize",
      body: "Adjust finishes, layouts, and details so it fits your life.",
    },
    {
      number: "04",
      title: "Build",
      body: "We take it from paper to framing to front door.",
    },
  ],
};

export const homeDesignsListingCopy = {
  filters: {
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    sqft: "Square Footage",
    stories: "Stories",
  },
  viewPlan: "View Plan",
  empty: "Nothing quite matches. Try loosening a filter, or ask us about a custom plan.",
};

export const awards = [
  {
    year: "2021",
    name: "Fulton Bank Award",
    nameLines: ["Fulton Bank", "Award"],
    honor: "Best Single-Family Home",
  },
  {
    year: "2024",
    name: "Fulton Bank Award",
    nameLines: ["Fulton Bank", "Award"],
    honor: "Best Single-Family Home",
  },
  {
    year: "2025",
    name: "Parade of Homes",
    nameLines: ["Parade of", "Homes"],
    honor: "Best of Show, Single-Family Division 3",
  },
  {
    year: "2026",
    name: "Parade of Homes",
    nameLines: ["Parade of", "Homes"],
    honor: "Best in Show, Lebanon County",
  },
];

export const introCopy = {
  eyebrow: "Our mission",
  headline: "Built with pride, made for living.",
  paragraphs: [
    "Pine Hill Building Co. is a hometown builder, and every home begins with one standard: it should look considered and feel like it belongs.",
    "Together, our team has been building homes across Central PA for over 80 years, in Lititz and throughout Lancaster County, as well as Lebanon and Cumberland County. When you build with Pine Hill Building Co., you're not just getting a home. You're becoming family.",
  ],
};

export const landPage = {
  eyebrow: "Your land. Your home.",
  headline: "Build On Your Land",
  subtitle: "We'll guide you from the homesite to the keys.",
  hero: {
    src: "/images/build-on-your-land/hero.jpg?v=2",
    alt: "Aerial view of a Pine Hill Building Co. home on a wooded homesite",
    width: 2880,
    height: 1618,
  },
  body: [
    "Building a home on your own land lets you tailor every part of it to how you live. From the homesite to the layout, our team guides you through each step of construction so the process stays personal and clear.",
    "At Pine Hill Building Co., we know a home should reflect who you are. Designers, builders, and project managers work with you so the finished home is a place you'd be proud to live. Talk with our team to start building on your land. Your vision, our experience.",
  ],
};

export const landCopy = landPage.body[0];

export const differenceCopy =
  "We believe it is time to build a home that includes more than “basic”. We feel it is important to move into a home that has hardwood floors, granite countertops, garage door openers, stainless steel appliances and more.";

export const differencePage = {
  eyebrow: "Why Pine Hill Building Co.",
  title: "The PHBC Difference",
  lede: "A hometown team, a finished standard, and room to make it yours.",
  hero: {
    src: "/images/difference/hero.jpg",
    alt: "Living room and kitchen in a finished Pine Hill Building Co. home",
    width: 1024,
    height: 683,
  },
  standardEyebrow: "The standard",
  standardTitle: "More than basic",
  standardBody:
    "We could have gone with the status quo and offered a base home at a base price. We believe it is time to build a home that includes more than “basic”, so you move into a place that already feels finished.",
  inclusions: [
    {
      title: "Exterior and entry",
      photo: {
        src: "/images/difference/entry.jpg",
        alt: "Covered front entry of a Pine Hill Building Co. home",
        width: 1024,
        height: 679,
      },
      items: [
        "Styled elevations with current lines",
        "8-foot, two-panel fiberglass front door, painted in your color, with a satin nickel handle set",
        "Garage door openers",
      ],
    },
    {
      title: "Light and space",
      photo: {
        src: "/images/difference/foyer.jpg",
        alt: "Foyer opening toward sliding patio doors and high ceilings in a Pine Hill Building Co. home",
        width: 1024,
        height: 683,
      },
      items: [
        "9-foot first-floor ceilings in every home",
        "8-foot Superior Wall basements, ready for future living space",
        "9-foot sliding patio door at the kitchen and dining, for as much natural light as possible, where the plan allows",
        "Railing on the main stair",
      ],
    },
    {
      title: "Kitchen and floors",
      photo: {
        src: "/images/gallery/hero.jpg",
        alt: "Kitchen island opening to living space in a Pine Hill Building Co. home",
        width: 1024,
        height: 550,
      },
      items: [
        "Flooring allowances generous enough for hardwood or luxury vinyl plank in the foyer, kitchen, and dining",
        "Cabinets with soft-close dovetail drawers",
        "Granite countertops",
        "Stainless steel appliances",
        "Stainless double-bowl sink and pull-down faucet",
        "Garbage disposal",
        "Water line to the refrigerator",
      ],
    },
  ],
  choicesEyebrow: "Personal Choices",
  choicesTitle: "Then make it yours",
  choicesBody:
    "Most of what you want is already in the home. What you are still dreaming of, Nicole and the team walk through with you: cabinets, counters, flooring, tile, and fixtures. If something is not on the list, ask. We will do our best to fit it within your budget.",
  choicesCta: "View Personal Choices",
  choicesHref: "/gallery/personal-choices/",
  choicesPhoto: {
    src: "/images/homepage/pine-hill-living.jpg?v=2",
    alt: "Living room with arched bookcases, fireplace, and timber beams in a Pine Hill Building Co. home",
    width: 5808,
    height: 3872,
  },
  awardsEyebrow: "Recognition",
  awardsTitle: "Award-winning homes",
  awardsBody: "Parade of Homes and Fulton Bank honors for homes built across Central PA.",
};

export const processPage = {
  eyebrow: "How we build",
  title: "Our Process",
  lede: "From the first homesite to the day we hand you the keys.",
  hero: {
    src: "/images/process/hero.jpg",
    alt: "Custom Pine Hill Building Co. home with a circular drive in Bent Creek",
    width: 4172,
    height: 2781,
  },
  introEyebrow: "Five steps",
  introTitle: "A home we'd live in, made your own",
  introCta: "See the five steps",
  introHref: "#step-01",
  introBody: [
    "You start with a home we would be proud to live in. From there, our process is designed so you can make it yours.",
    "We offer just enough personal choices to make the home unique to you, without overwhelming you with too much. We guide you every step of the way, from choosing your homesite and home design to the finishes that bring your style\u00a0to\u00a0life.",
  ],
  steps: [
    {
      number: "01",
      title: "Location, Location, Location",
      body: "Finding the neighborhood and location that best suits you and your family is the first step. Then it comes down to choosing the homesite. Location is the one thing you will not be able to change later, so we take the time to get it right. We are always looking for new locations and new neighborhoods as well.",
      cta: "Explore Locations",
      href: "/communities/",
      photo: {
        src: "/images/new-homes/hero.jpg",
        alt: "A Pine Hill Building Co. home on a landscaped homesite",
        width: 5683,
        height: 3789,
        objectPosition: "object-center",
      },
    },
    {
      number: "02",
      title: "Home Style",
      body: "We are here to listen to your needs and help you decide which home layout and style best suits your vision. We have taken a lot of time to design our homes with a style and plan we would feel comfortable living in. Every family has their own vision, and we will help you use our personal choices to see that vision come to life.",
      cta: "View Home Designs",
      href: "/home-designs/",
      photo: {
        src: "/images/process/location.jpg?v=2",
        alt: "A couple reviewing home listings together on a laptop",
        width: 758,
        height: 469,
        objectPosition: "object-center",
      },
    },
    {
      number: "03",
      title: "Financing",
      body: "Together, our team has more than 80 years in new-home construction, and good working relationships with lenders who have proven reliable and professional. We will give you a list of preferred lenders and ask you to talk with them about construction loans and getting a pre-approval, so you can move forward with the build.",
      cta: "Talk with our team",
      href: "/contact/",
      photo: {
        src: "/images/process/financing.jpg",
        alt: "A handshake outside a newly built home",
        width: 1024,
        height: 500,
        objectPosition: "object-center",
      },
    },
    {
      number: "04",
      title: "Building Your Home",
      body: "At this stage your part is done, and it is time to watch it become a reality. We will contact you and set up meetings throughout construction to keep you updated and informed.",
      photo: {
        src: "/images/process/building.jpg",
        alt: "A Pine Hill Building Co. home under construction, with soil in the foreground and a clear sky",
        width: 1800,
        height: 2400,
        objectPosition: "object-[center_58%]",
      },
    },
    {
      number: "05",
      title: "Building Relationships",
      body: "Once you become a Pine Hill Building Co. homeowner, you are considered family. We stand behind our homes with a 1-year home warranty.",
      cta: "Talk with our team",
      href: "/contact/",
      photo: {
        src: "/images/process/relationships.jpg",
        alt: "A couple holding hands in front of their new home",
        width: 1024,
        height: 682,
        objectPosition: "object-center",
      },
    },
  ],
};

export function formatPrice(price: number) {
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function statusLabel(status: HomeStatus) {
  if (status === "under-contract") return "Under contract";
  if (status === "sold") return "Sold";
  return "Available";
}

export function availableHomes(limit = 6) {
  return homes
    .filter((home) => home.status === "available" || home.status === "under-contract")
    .slice(0, limit);
}

function isForSale(home: Home) {
  return home.status === "available" || home.status === "under-contract";
}

/** Other for-sale homes in the same community, only when two or more are listed. */
export function neighboringForSaleHomes(home: Home) {
  if (!home.communitySlug) return [];
  const listed = homes.filter((item) => item.communitySlug === home.communitySlug && isForSale(item));
  if (listed.length < 2) return [];
  return listed.filter((item) => item.slug !== home.slug);
}

export function featuredDesigns() {
  return homeDesigns.filter((design) => design.featured);
}

export function communityBySlug(slug: string) {
  return communities.find((community) => community.slug === slug);
}

export function homeBySlug(slug: string) {
  return homes.find((home) => home.slug === slug);
}

export function designBySlug(slug: string) {
  return homeDesigns.find((design) => design.slug === slug);
}

type Photo = Home["photo"];

/** Interior shot shown on listing-card hover. */
const homeHoverPhotos: Partial<Record<string, Photo>> = {
  "3-balsam-lane": {
    src: img("2026/01/35-web-or-mls-BSV-35-1024x683.jpg"),
    alt: "Kitchen at 3 Balsam Lane by Pine Hill Building Co.",
    width: 1024,
    height: 683,
  },
  "1225-hunsicker-rd": {
    src: img("2026/01/048-Vincent-Morgan-RE-Media_1225-Hunsicker-Rd-048-1024x683.jpg"),
    alt: "Kitchen at 1225 Hunsicker Rd by Pine Hill Building Co.",
    width: 1024,
    height: 683,
  },
  "401-jamesfield-dr": {
    src: img("2025/08/BSV-57-1024x681.jpg"),
    alt: "Kitchen in a similar Pine Hill Building Co. home to 401 Jamesfield Drive",
    width: 1024,
    height: 681,
  },
  "433-jamesfield-dr": {
    src: img("2026/05/25-web-or-mls-BSV-34-1024x682.jpg"),
    alt: "Kitchen at 433 Jamesfield Drive by Pine Hill Building Co.",
    width: 1024,
    height: 682,
  },
  "837-wheatfield-ln": {
    src: img("2025/06/Kitchen-3-1024x683.jpg"),
    alt: "Kitchen at 837 Wheatfield Lane by Pine Hill Building Co.",
    width: 1024,
    height: 683,
  },
  "407-cannon-way": {
    src: img("2025/11/2-1024x684.jpg"),
    alt: "Kitchen at 407 Cannon Way by Pine Hill Building Co.",
    width: 1024,
    height: 684,
  },
  "421-cannon-way": {
    src: img("2026/03/43-web-or-mls-BSV-43-1024x683.jpg"),
    alt: "Kitchen at 421 Cannon Way by Pine Hill Building Co.",
    width: 1024,
    height: 683,
  },
};

export function homeHoverPhoto(home: Home): Photo | null {
  if (home.hoverPhoto && home.hoverPhoto.src !== home.photo.src) return home.hoverPhoto;
  const extra = homeHoverPhotos[home.slug];
  if (extra && extra.src !== home.photo.src) return extra;
  return null;
}
