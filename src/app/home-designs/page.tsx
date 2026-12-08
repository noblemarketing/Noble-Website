import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { HomeDesignsListing } from "@/components/HomeDesignsListing";
import { homeDesigns, homeDesignsCta, homeDesignsHowItWorks } from "@/lib/data";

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
          <p className="eyebrow text-on-dark">28 Unique Pine Hill plans</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            Home Designs
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">
            Find the One That Feels Like Yours
          </p>
        </div>
      </section>

      <section className="bg-coconut py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-primary sm:text-4xl">{homeDesignsHowItWorks.title}</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {homeDesignsHowItWorks.steps.map((step) => (
              <li key={step.number}>
                <p className="font-serif text-xl text-primary sm:text-2xl">
                  <span className="text-gold">{step.number} — </span>
                  {step.title}
                </p>
                <p className="mt-3 text-foreground-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <HomeDesignsListing designs={homeDesigns} />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-serif text-3xl text-primary sm:text-5xl">{homeDesignsCta.headline}</h2>
          <p className="mt-5 text-lg text-foreground-muted">{homeDesignsCta.body}</p>
          <ButtonLink href={homeDesignsCta.href} className="mt-8">
            {homeDesignsCta.cta}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
