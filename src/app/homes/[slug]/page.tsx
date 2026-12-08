import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { communityBySlug, designBySlug, formatPrice, homeBySlug, homes, statusLabel } from "@/lib/data";

export function generateStaticParams() {
  return homes.map((home) => ({ slug: home.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const home = homeBySlug(slug);
  return { title: home ? home.address : "Home" };
}

export default async function HomeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const home = homeBySlug(slug);
  if (!home) notFound();
  const design = designBySlug(home.designSlug);
  const community = home.communitySlug ? communityBySlug(home.communitySlug) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      {home.status === "sold" ? (
        <p className="mb-4 inline-block bg-walnut px-3 py-1 text-sm font-bold uppercase text-on-dark">Sold</p>
      ) : (
        <p className="mb-4 inline-block bg-evergreen px-3 py-1 text-sm font-bold uppercase text-on-dark">
          {statusLabel(home.status)}
        </p>
      )}
      <h1 className="font-serif text-4xl">{home.address}</h1>
      <p className="mt-2 text-foreground-muted">
        {home.city}, {home.state} · {formatPrice(home.price)}
      </p>
      <p className="mt-1 text-foreground-muted">
        {home.beds} beds · {home.baths} baths · {home.sqft.toLocaleString()} sqft
        {home.garage ? ` · ${home.garage}` : ""}
      </p>
      {home.openHouse ? <p className="mt-2 font-semibold text-primary">{home.openHouse}</p> : null}
      <div className="relative mt-8 aspect-[16/10]">
        <Image src={home.photo.src} alt={home.photo.alt} fill className="object-cover" sizes="100vw" />
      </div>
      <div className="mt-6 space-y-2 text-sm">
        {design ? (
          <p>
            Design:{" "}
            <Link className="link" href={`/home-designs/${design.slug}/`}>
              The {design.name}
            </Link>
          </p>
        ) : null}
        {community ? (
          <p>
            Community:{" "}
            <Link className="link" href={`/communities/${community.slug}/`}>
              {community.name}
            </Link>
          </p>
        ) : (
          <p>Not in a named community — listed on New Homes only.</p>
        )}
      </div>
    </div>
  );
}
