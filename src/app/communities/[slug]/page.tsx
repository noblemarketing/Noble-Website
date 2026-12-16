import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { HomeCardPhoto } from "@/components/HomeCardPhoto";
import { communities, communityBySlug, designBySlug, formatPrice } from "@/lib/data";
import { getHomesByCommunity } from "@/lib/inventory";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return communities.map((community) => ({ slug: community.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = communityBySlug(slug);
  return { title: community?.name || "Community", description: site.description };
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = communityBySlug(slug);
  if (!community) notFound();
  const listed = await getHomesByCommunity(community.slug);
  const availableCount = listed.filter((home) => home.status !== "sold").length;
  const soldCount = listed.length - availableCount;
  const homesHeading =
    availableCount && soldCount
      ? `${availableCount} available · ${soldCount} sold`
      : availableCount
        ? `${availableCount} ${availableCount === 1 ? "home" : "homes"} available`
        : listed.length
          ? "Sold homes"
          : "Homes";

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={community.photo.src}
          alt={community.photo.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{community.location}</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            {community.name}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="eyebrow text-gold">Homes in this community</p>
        <h2 className="mt-3 font-serif text-3xl text-primary sm:text-4xl">{homesHeading}</h2>
        {listed.length ? (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {listed.map((home) => {
              const design = designBySlug(home.designSlug);
              return (
                <Link
                  key={home.slug}
                  href={`/available-homes/${home.slug}/`}
                  className="group block border border-border"
                >
                  <HomeCardPhoto home={home} sizes="(max-width: 1024px) 50vw, 33vw" />
                  <div className="p-4">
                    {design ? (
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                        The {design.name}
                      </p>
                    ) : null}
                    <h3 className={`${design ? "mt-1" : ""} font-serif text-2xl`}>{home.address}</h3>
                    <p className="text-sm text-foreground-muted">
                      {home.city}, {home.state}
                    </p>
                    <p className="mt-1">{formatPrice(home.price)}</p>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {home.beds} beds · {home.baths} baths
                      {home.garage ? ` · ${home.garage}` : ""}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="mt-6 text-foreground-muted">
            No currently listed homes are attached to this community.
          </p>
        )}
      </div>
    </>
  );
}
