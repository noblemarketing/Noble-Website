import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { designBySlug, homeDesigns, homes } from "@/lib/data";

export function generateStaticParams() {
  return homeDesigns.map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const design = designBySlug(slug);
  return { title: design ? `The ${design.name}` : "Home design" };
}

export default async function DesignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const design = designBySlug(slug);
  if (!design) notFound();
  const matches = homes.filter((home) => home.designSlug === design.slug && home.status !== "sold");

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-5xl">The {design.name}</h1>
      <p className="mt-2 text-sm text-foreground-muted sm:text-base">
        {design.beds} beds · {design.baths} baths · {design.sqft.toLocaleString()} sqft
      </p>
      <div className="relative mt-8 aspect-[16/10]">
        <Image src={design.photo.src} alt={design.photo.alt} fill className="object-cover" sizes="100vw" />
      </div>
      {matches.length ? (
        <div className="mt-10">
          <h2 className="font-serif text-2xl">See this design at…</h2>
          <ul className="mt-3 space-y-2">
            {matches.map((home) => (
              <li key={home.slug}>
                <Link href={`/available-homes/${home.slug}/`} className="link">
                  {home.address}, {home.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
