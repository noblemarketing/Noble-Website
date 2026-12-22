import Image from "next/image";
import { AwardsSection } from "@/components/AwardsBand";
import { ButtonLink } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/Testimonials";
import { contactPage, reviews } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata = { title: "Contact Us", description: site.description };

export default function ContactPage() {
  const page = contactPage;

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={page.hero.src}
          alt={page.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_70%]"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{page.eyebrow}</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            {page.title}
          </h1>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-background px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <p className="eyebrow text-gold">{page.detailsEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
            {page.detailsTitle}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">{page.detailsBody}</p>
          <dl className="mt-10 max-w-md space-y-7">
            <div>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">Address</dt>
              <dd className="mt-2 text-lg text-foreground">
                <p>{site.streetAddress}</p>
                <p>
                  {site.addressLocality}, {site.addressRegion} {site.postalCode}
                </p>
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">Phone</dt>
              <dd className="mt-2 text-lg">
                <a className="link" href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">Email</dt>
              <dd className="mt-2 text-lg">
                <a className="link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex items-center bg-surface px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="w-full max-w-lg">
            <ContactForm title={page.formTitle} />
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col justify-center bg-linen px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <p className="eyebrow text-gold">{page.teamEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
            {page.teamTitle}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">{page.teamBody}</p>
          <ButtonLink href={page.teamHref} className="mt-8 self-start">
            {page.teamCta}
          </ButtonLink>
        </div>
        <div className="relative min-w-0 aspect-[5/3] w-full">
          <Image
            src={page.teamPhoto.src}
            alt={page.teamPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <AwardsSection eyebrow={page.awardsEyebrow} title={page.awardsTitle} body={page.awardsBody} />

      <Testimonials reviews={reviews} />
    </>
  );
}
