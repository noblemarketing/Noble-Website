import Image from "next/image";
import Link from "next/link";
import { communities } from "@/lib/data";

export const metadata = { title: "Our Communities" };

export default function CommunitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl">Our Communities</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {communities.map((community) => (
          <Link key={community.slug} href={`/communities/${community.slug}/`} className="block">
            <div className="relative aspect-[4/3]">
              <Image src={community.photo.src} alt={community.photo.alt} fill className="object-cover" sizes="33vw" />
            </div>
            <h2 className="mt-3 font-serif text-2xl">{community.name}</h2>
            <p className="text-sm text-foreground-muted">{community.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
