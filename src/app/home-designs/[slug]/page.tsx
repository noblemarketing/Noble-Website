import { notFound } from "next/navigation";
import { DesignListing } from "@/components/DesignListing";
import { designBySlug, homeDesigns } from "@/lib/data";
import { detailsForDesign } from "@/lib/designs";
import { getInventoryHomes } from "@/lib/inventory";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return homeDesigns.map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const design = designBySlug(slug);
  return { title: design ? `The ${design.name}` : "Home design", description: site.description };
}

export default async function DesignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const design = designBySlug(slug);
  if (!design) notFound();
  const inventory = await getInventoryHomes();
  const matches = inventory.filter(
    (home) => home.designSlug === design.slug && home.status !== "sold",
  );

  return <DesignListing design={design} details={detailsForDesign(design.slug)} matches={matches} />;
}
