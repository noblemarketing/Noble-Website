import Image from "next/image";
import { CommunitiesMap } from "@/components/CommunitiesMap";
import { NewHomesFilter } from "@/components/NewHomesFilter";
import { availableHomes, communities } from "@/lib/data";

export const metadata = { title: "Available Homes" };
export const dynamic = "force-dynamic";

export default async function AvailableHomesPage({
  searchParams,
}: {
  searchParams: Promise<{ community?: string }>;
}) {
  const { community } = await searchParams;
  const list = availableHomes(20);
  const initialCommunity =
    community && communities.some((item) => item.slug === community) ? community : undefined;
  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src="/images/new-homes/hero.jpg"
          alt="Pine Hill Building Co. home exterior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{list.length} homes available</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            Available Homes
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-on-dark/90 sm:mt-5 sm:text-base lg:text-lg">
            Look through the Pine Hill Building Co. homes available right now in Lititz, Lancaster and
            Lebanon.
          </p>
        </div>
      </section>

      <NewHomesFilter
        key={initialCommunity ?? "all"}
        homes={list}
        initialCommunity={initialCommunity}
      />

      <CommunitiesMap ctaHref="/communities/" ctaLabel="Learn More" />
    </>
  );
}
