export const site = {
  name: "Pine Hill Building Co.",
  shortName: "PHBC Homes",
  tagline: "Integrity. Pride. Passion.",
  description:
    "Pine Hill Building Co. is a Lititz, Pennsylvania home builder creating thoughtfully designed homes across Lancaster County and Central PA.",
  inventoryDescription:
    "Pine Hill Building Co. is a Lititz, Pennsylvania home builder creating thoughtfully designed new homes across Lancaster County and Central PA.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.phbchomes.com",
  phoneDisplay: "(717) 679-7927",
  phoneTel: "+17176797927",
  email: "nicole@phbchomes.com",
  streetAddress: "519 E. Main St.",
  addressLocality: "Lititz",
  addressRegion: "PA",
  postalCode: "17543",
  instagram: "https://www.instagram.com/phbchomes/",
  facebook: "https://www.facebook.com/Pine-Hill-Building-Co-110969840558199/",
  logo: {
    src: "/images/logos/wordmark-dark.png",
    alt: "Pine Hill Building Co. logo",
    width: 628,
    height: 157,
  },
  monogram: {
    src: "/images/ph-monogram.png",
    alt: "Pine Hill Building Co. monogram",
    width: 148,
    height: 148,
  },
  /** Official lockups in public/images/logos — pull by key as needed. */
  logos: {
    wordmarkDark: {
      src: "/images/logos/wordmark-dark.png",
      alt: "Pine Hill Building Co. wordmark",
      width: 628,
      height: 157,
    },
    wordmarkLight: {
      src: "/images/logos/wordmark-light.png",
      alt: "Pine Hill Building Co. wordmark",
      width: 628,
      height: 157,
    },
    stackedLight: {
      src: "/images/logos/stacked-light.png",
      alt: "Pine Hill Building Co. stacked logo",
      width: 616,
      height: 616,
    },
    stackedDark: {
      src: "/images/logos/stacked-dark.png",
      alt: "Pine Hill Building Co. stacked logo",
      width: 616,
      height: 616,
    },
  },
} as const;

export const fullAddress = `${site.streetAddress}, ${site.addressLocality}, ${site.addressRegion} ${site.postalCode}`;

export { communityNavGroups } from "./data";
