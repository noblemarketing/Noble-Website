import Image from "next/image";
import Link from "next/link";
import { InspirationGallery } from "@/components/InspirationGallery";
import { aboutPage, aboutTeam } from "@/lib/data";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  const { hero, headline, body, closer, story } = aboutPage;

  return (
    <>
      <section className="relative min-h-[55vh] w-full sm:min-h-[72vh]">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-center font-serif text-4xl text-primary sm:text-5xl">{headline}</h1>
          <div className="mt-8 space-y-5 text-center text-sm leading-relaxed text-foreground-muted sm:text-base">
            {body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-10 text-center font-serif text-2xl leading-snug text-primary sm:text-3xl lg:text-[2.15rem]">
            {closer}
          </p>
        </div>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="on-dark flex flex-col justify-center bg-walnut px-8 py-14 text-on-dark sm:px-14 lg:px-16 lg:py-16">
          <h2 className="font-serif text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Who
            <br />
            We Are
          </h2>
          <p className="mt-8 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-on-dark/80">
            {story.lines}
          </p>
          <Link
            href={story.href}
            className="mt-8 inline-flex w-fit items-center text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-on-dark"
          >
            {story.cta}
          </Link>
        </div>
        <div className="relative aspect-[5/3] min-h-[16rem] lg:aspect-auto lg:min-h-full">
          <Image
            src={story.photo.src}
            alt={story.photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-12">
          {aboutTeam.map((member) => (
            <li key={member.slug} className="text-center">
              <div className="relative mx-auto aspect-[5/6] w-full max-w-[16rem] overflow-hidden">
                <Image
                  src={`/images/about/team/${member.slug}.jpg`}
                  alt={member.title ? `${member.name}, ${member.title}` : member.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover object-[center_18%]"
                />
              </div>
              <p className="mt-4 font-serif text-lg text-primary sm:text-xl">{member.name}</p>
              {member.title ? (
                <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                  {member.title}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <InspirationGallery />
    </>
  );
}
