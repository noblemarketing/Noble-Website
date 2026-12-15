import type { MetadataRoute } from "next";
import { communities, homeDesigns } from "@/lib/data";
import { getInventoryHomes } from "@/lib/inventory";
import { site } from "@/lib/site";

const origin = site.url.replace(/\/$/, "");

function entry(path: string, priority = 0.7): MetadataRoute.Sitemap[number] {
  return {
    url: `${origin}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const homes = await getInventoryHomes();
  return [
    entry("/", 1),
    entry("/about/"),
    entry("/the-difference/"),
    entry("/our-process/"),
    entry("/available-homes/"),
    entry("/sold-homes/"),
    ...homes.map((home) => entry(`/available-homes/${home.slug}/`)),
    entry("/home-designs/"),
    ...homeDesigns.map((design) => entry(`/home-designs/${design.slug}/`)),
    entry("/communities/"),
    ...communities.map((community) => entry(`/communities/${community.slug}/`)),
    entry("/build-on-your-land/"),
    entry("/gallery/"),
    entry("/gallery/personal-choices/"),
    entry("/contact/"),
    entry("/contact/warranty-request/"),
    entry("/privacy-policy/"),
  ];
}
