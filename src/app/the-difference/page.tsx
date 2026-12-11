import Image from "next/image";
import { AwardsBand } from "@/components/AwardsBand";
import { ButtonLink } from "@/components/Button";
import { Testimonials } from "@/components/Testimonials";
import { differencePage, reviews } from "@/lib/data";

export const metadata = { title: "The PHBC Difference" };

export default function DifferencePage() {
  const page = differencePage;

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={page.hero.src}
          alt={page.hero.alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{page.eyebrow}</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            {page.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">{page.lede}</p>
        </div>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col justify-center bg-background px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <p className="eyebrow text-gold">{page.teamEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
            {page.teamTitle}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-foreground-muted">
            {page.teamBody.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="relative min-w-0 aspect-[5/3] w-full lg:aspect-auto lg:min-h-full">
          <Image
            src={page.teamPhoto.src}
            alt={page.teamPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_40%]"
          />
        </div>
      </section>

      <section className="bg-linen px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-5 sm:gap-6">
            <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-gold">{page.standardEyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
                {page.standardTitle}
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">{page.standardBody}</p>
              <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {page.inclusions.map((group) => (
                  <div key={group.title} className="min-w-0">
                    <div className="relative aspect-[3/2] w-full overflow-hidden">
                      <Image
                        src={group.photo.src}
                        alt={group.photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl text-primary">{group.title}</h3>
                    <ul className="mt-4 space-y-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-foreground-muted sm:text-base"
                        >
                          <span className="mt-[0.7em] h-px w-3.5 shrink-0 bg-gold" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative min-w-0 aspect-[5/3] w-full lg:aspect-auto lg:min-h-full">
          <Image
            src={page.choicesPhoto.src}
            alt={page.choicesPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center bg-surface px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <p className="eyebrow text-gold">{page.choicesEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
            {page.choicesTitle}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">{page.choicesBody}</p>
          <ButtonLink href={page.choicesHref} className="mt-8 self-start">
            {page.choicesCta}
          </ButtonLink>
        </div>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col justify-center bg-linen px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <p className="eyebrow text-gold">{page.familyEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
            {page.familyTitle}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-foreground-muted">
            {page.familyBody.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <ButtonLink href={page.familyHref} className="mt-8 self-start">
            {page.familyCta}
          </ButtonLink>
        </div>
        <div className="relative min-w-0 aspect-[5/3] w-full lg:aspect-auto lg:min-h-full">
          <Image
            src={page.familyPhoto.src}
            alt={page.familyPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_40%]"
          />
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="eyebrow text-gold">{page.awardsEyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.5rem]">{page.awardsTitle}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-foreground-muted">{page.awardsBody}</p>
          <AwardsBand size="featured" />
        </div>
      </section>

      <Testimonials reviews={reviews} />
    </>
  );
}
