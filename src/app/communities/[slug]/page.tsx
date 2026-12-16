import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { communities, communityBySlug, formatPrice, homes } from "@/lib/data";

export function generateStaticParams() {
  return communities.map((community) => ({ slug: community.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = communityBySlug(slug);
  return { title: community?.name || "Community" };
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = communityBySlug(slug);
  if (!community) notFound();
  const listed = homes.filter((home) => home.communitySlug === community.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-5xl">{community.name}</h1>
      <p className="mt-2 text-sm text-foreground-muted sm:text-base">{community.summary}</p>
      <div className="relative mt-8 aspect-[16/9]">
        <Image src={community.photo.src} alt={community.photo.alt} fill className="object-cover" sizes="100vw" />
      </div>
      <h2 className="mt-10 font-serif text-2xl">Homes in this community</h2>
      {listed.length ? (
        <ul className="mt-4 space-y-3">
          {listed.map((home) => (
            <li key={home.slug}>
              <Link href={`/available-homes/${home.slug}/`} className="link">
                {home.address} — {formatPrice(home.price)}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-foreground-muted">No currently listed homes are attached to this community.</p>
      )}
    </div>
  );
}
