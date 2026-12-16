import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { Testimonials } from "@/components/Testimonials";
import { designBySlug, formatPrice, reviews } from "@/lib/data";
import { getSoldHomes } from "@/lib/inventory";
import { site } from "@/lib/site";

export const metadata = {
  title: "Sold Homes",
  description: site.inventoryDescription,
};
export const dynamic = "force-dynamic";

export default async function SoldHomesPage() {
  const sold = await getSoldHomes();

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src="/images/sold-homes/hero.jpg"
          alt="Front exterior of a completed Pine Hill Building Co. home"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">
            {sold.length} {sold.length === 1 ? "home" : "homes"} sold
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            Sold Homes
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sold.map((home) => {
            const design = designBySlug(home.designSlug);
            return (
            <Link
              key={home.slug}
              href={`/available-homes/${home.slug}/`}
              className="group block border border-border"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={home.photo.src}
                  alt={home.photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <StatusBadge status={home.status} />
              </div>
              <div className="p-4">
                {design ? (
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    The {design.name}
                  </p>
                ) : null}
                <h2 className={`${design ? "mt-1" : ""} font-serif text-2xl`}>{home.address}</h2>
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
      </div>

      <Testimonials reviews={reviews} />
    </>
  );
}
