import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { HomeDesignsListing } from "@/components/HomeDesignsListing";
import { HowItWorks } from "@/components/HowItWorks";
import { homeDesigns, landPage } from "@/lib/data";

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
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">28 Unique Pine Hill Building Co. plans</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            Home Designs
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:mt-5 sm:text-base lg:text-lg">
            Find the One That Feels Like Yours
          </p>
        </div>
      </section>

      <HomeDesignsListing designs={homeDesigns} />

      <HowItWorks />

      <section className="on-dark bg-walnut text-on-dark">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[11rem] sm:min-h-[12rem] lg:min-h-[14rem]">
            <Image
              src={landPage.hero.src}
              alt={landPage.hero.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-8 sm:px-12 lg:px-16 lg:py-9">
            <h2 className="font-serif text-2xl text-on-dark sm:text-3xl">Build On Your Land</h2>
            <p className="mt-2 max-w-md text-sm text-gold sm:text-base">
              Already have a homesite? We can build on it.
            </p>
            <ButtonLink href="/build-on-your-land/" className="mt-5 self-start">
              Build On Your Land
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
