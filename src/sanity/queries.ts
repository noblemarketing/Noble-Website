import groq from "groq";

const figure = groq`{
  "src": asset->url,
  "alt": alt,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;

export const homesQuery = groq`*[_type == "home" && defined(slug.current)] | order(status asc, price desc) {
  "slug": slug.current,
  address,
  city,
  state,
  zip,
  price,
  status,
  beds,
  baths,
  sqft,
  garage,
  stories,
  masterFloor,
  firstFloorBedroom,
  gpsAddress,
  mapLat,
  mapLng,
  openHouse,
  description,
  schoolElementary,
  schoolMiddle,
  schoolHigh,
  matterport,
  reelUrl,
  "designSlug": design->slug.current,
  "communitySlug": community->slug.current,
  "photo": photo${figure},
  "hoverPhoto": hoverPhoto${figure},
  "gallery": gallery[]${figure},
  "plans": plans[]{
    label,
    "src": image.asset->url,
    "alt": image.alt,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height
  },
  "planPdf": planPdf.asset->url
}`;

export const availableHomesPageQuery = groq`*[_type == "availableHomesPage"][0]{
  headline,
  lede,
  "hero": hero${figure}
}`;
