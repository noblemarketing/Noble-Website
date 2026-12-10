import { notFound } from "next/navigation";
import { HomeListing } from "@/components/HomeListing";
import { communityBySlug, designBySlug, homeBySlug, homes } from "@/lib/data";
import { listingBySlug } from "@/lib/listings";

export function generateStaticParams() {
  return homes.map((home) => ({ slug: home.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const home = homeBySlug(slug);
  if (!home) return { title: "Home" };
  return { title: `${home.address}, ${home.city}` };
}

export default async function HomeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const home = homeBySlug(slug);
  if (!home) notFound();
  const design = designBySlug(home.designSlug);
  const community = home.communitySlug ? communityBySlug(home.communitySlug) ?? null : null;
  const listing = listingBySlug(home.slug);

  return (
    <HomeListing home={home} design={design} community={community} listing={listing} />
  );
}
