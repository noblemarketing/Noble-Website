import Image from "next/image";
import Link from "next/link";
import { formatPrice, homes } from "@/lib/data";

export const metadata = { title: "Sold Homes" };

export default function SoldHomesPage() {
  const sold = homes.filter((home) => home.status === "sold");
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl">Sold Homes</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sold.map((home) => (
          <Link key={home.slug} href={`/homes/${home.slug}/`} className="block border border-border">
            <div className="relative aspect-[4/3]">
              <Image src={home.photo.src} alt={home.photo.alt} fill className="object-cover" sizes="33vw" />
              <span className="absolute left-3 top-3 bg-walnut px-2 py-1 text-xs font-bold uppercase text-on-dark">
                Sold
              </span>
            </div>
            <div className="p-4">
              <h2 className="font-serif text-2xl">{home.address}</h2>
              <p>{formatPrice(home.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
