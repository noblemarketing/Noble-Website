import Image from "next/image";
import Link from "next/link";
import { homeDesigns } from "@/lib/data";

export const metadata = { title: "Home Designs" };

export default function HomeDesignsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl">Home Designs</h1>
      <p className="mt-3 text-foreground-muted">All {homeDesigns.length} Pine Hill plans.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {homeDesigns.map((design) => (
          <Link key={design.slug} href={`/home-designs/${design.slug}/`}>
            <div className="relative aspect-[4/3]">
              <Image src={design.photo.src} alt={design.photo.alt} fill className="object-cover" sizes="25vw" />
            </div>
            <h2 className="mt-2 font-serif text-xl">{design.name}</h2>
            <p className="text-sm text-foreground-muted">
              {design.beds} beds · {design.baths} baths · {design.sqft.toLocaleString()} sqft
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
