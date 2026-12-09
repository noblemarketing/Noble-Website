import Image from "next/image";

export function LookbookHero({
  image,
  title = "Our Homes",
  kicker = "LOOKBOOK",
}: {
  image: { src: string; alt: string };
  title?: string;
  kicker?: string;
}) {
  return (
    <section className="on-dark relative min-h-[70vh] w-full overflow-hidden text-on-dark sm:min-h-[85vh] lg:min-h-[92vh]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-walnut/35 via-walnut/10 to-walnut/45" />
      <div className="relative z-10 flex min-h-[70vh] flex-col justify-between px-5 pb-8 pt-[calc(var(--nav-height-mobile)+1.25rem)] sm:min-h-[85vh] sm:px-10 sm:pb-12 lg:min-h-[92vh] lg:px-16 lg:pb-14 lg:pt-[calc(var(--nav-height-desktop)+1.5rem)]">
        <h1 className="font-serif italic text-[2.35rem] leading-none tracking-tight text-on-dark sm:text-5xl lg:text-6xl">
          {title}
          <span className="sr-only"> {kicker.toLowerCase()}</span>
        </h1>
        <p
          aria-hidden
          className="font-serif italic text-[clamp(3.25rem,14vw,9.5rem)] leading-[0.9] tracking-[0.02em] text-on-dark"
        >
          {kicker}
        </p>
      </div>
    </section>
  );
}
