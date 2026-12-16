import Image from "next/image";
import { AwardsSection } from "@/components/AwardsBand";
import { InspirationGallery } from "@/components/InspirationGallery";
import { PlanWatermark } from "@/components/PlanWatermark";
import { Testimonials } from "@/components/Testimonials";
import { aboutPage, aboutTeam, planWatermarks, reviews } from "@/lib/data";

export const metadata = { title: "About Us" };
export const dynamic = "force-dynamic";

export default function AboutPage() {
  const { hero, eyebrow, title, body, closer, photo, awardsEyebrow, awardsTitle, awardsBody } =
    aboutPage;

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{eyebrow}</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col justify-center bg-background px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <h2 className="max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
            {closer}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-sm leading-relaxed text-foreground-muted sm:text-base">
            {body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[5/3] min-h-[16rem] lg:aspect-auto lg:min-h-full">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-linen py-16 sm:py-24">
        <PlanWatermark
          src={planWatermarks.front}
          size="section"
          align="center"
          className="inset-0"
          imageClassName="!opacity-[0.13] scale-[1.15]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-5 sm:gap-6">
            <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-gold">The faces behind your home</p>
              <h2 className="mt-3 scroll-mt-28 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
                Meet the Team
              </h2>
              <div className="mt-10 grid gap-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
                {aboutTeam.map((member) => (
                  <article key={member.slug} className="flex flex-col items-center">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                      <Image
                        src={`/images/about/team/${member.slug}.jpg`}
                        alt={
                          member.title
                            ? `${member.name}, ${member.title} at Pine Hill Building Co.`
                            : `${member.name} of Pine Hill Building Co.`
                        }
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <h3 className="mt-5 text-center font-serif text-lg uppercase tracking-[0.2em] text-primary sm:text-xl">
                      {member.name}
                    </h3>
                    {member.title ? (
                      <p className="mt-2 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                        {member.title}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AwardsSection eyebrow={awardsEyebrow} title={awardsTitle} body={awardsBody} />

      <Testimonials reviews={reviews} />

      <InspirationGallery />
    </>
  );
}
