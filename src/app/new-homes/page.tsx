import Image from "next/image";
import Link from "next/link";
import { availableHomes, formatPrice, homes, statusLabel } from "@/lib/data";

export const metadata = { title: "New Homes" };

export default function NewHomesPage() {
  const list = availableHomes(20);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-primary">New Homes</h1>
      <p className="mt-3 max-w-2xl text-foreground-muted">
        Available homes, including homes not in a named community, plus featured designs from Pine Hill Building Co.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((home) => (
          <Link key={home.slug} href={`/homes/${home.slug}/`} className="block border border-border">
            <div className="relative aspect-[4/3]">
              <Image src={home.photo.src} alt={home.photo.alt} fill className="object-cover" sizes="33vw" />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{statusLabel(home.status)}</p>
              <h2 className="font-serif text-2xl">{home.address}</h2>
              <p>{formatPrice(home.price)}</p>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm text-foreground-muted">{homes.length} homes in inventory (including sold).</p>
    </div>
  );
}
