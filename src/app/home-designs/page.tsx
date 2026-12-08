import Image from "next/image";
import Link from "next/link";
import { homeDesigns } from "@/lib/data";

export const metadata = { title: "Home Designs" };

export default function HomeDesignsPage() {
  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src="/images/home-designs/hero.jpg"
          alt="Reviewing a Pine Hill Building Co. home design on the kitchen island"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/55" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">Thoughtful floorplans</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            Home Designs
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">
            All {homeDesigns.length} Pine Hill plans.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
    </>
  );
}
