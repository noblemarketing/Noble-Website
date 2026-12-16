import { notFound } from "next/navigation";
import { HomeListing } from "@/components/HomeListing";
import { communityBySlug, designBySlug, homes } from "@/lib/data";
import {
  getHomeBySlug,
  getInventoryHomes,
  getListingBySlug,
  neighboringHomes,
} from "@/lib/inventory";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const inventory = await getInventoryHomes();
  const slugs = new Set([...homes.map((home) => home.slug), ...inventory.map((home) => home.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const home = await getHomeBySlug(slug);
  if (!home) return { title: "Home", description: site.inventoryDescription };
  return { title: `${home.address}, ${home.city}`, description: site.inventoryDescription };
}

export default async function HomeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const inventory = await getInventoryHomes();
  const home = inventory.find((item) => item.slug === slug);
  if (!home) notFound();
  const design = designBySlug(home.designSlug);
  const community = home.communitySlug ? communityBySlug(home.communitySlug) ?? null : null;
  const listing = await getListingBySlug(home.slug);
  const neighbors = neighboringHomes(home, inventory);

  return (
    <HomeListing
      home={home}
      design={design}
      community={community}
      listing={listing}
      neighbors={neighbors}
    />
  );
}
