import Image from "next/image";
import { PhotoGallery } from "@/components/PhotoGallery";
import { rooms } from "@/lib/gallery";

export const metadata = { title: "Photo Gallery" };

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src="/images/gallery/hero.jpg"
          alt="Kitchen island opening to the living room in a Pine Hill Building Co. home"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{rooms.length} finish collections</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            Photo Gallery
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">
            Kitchens, baths, exteriors, and the rooms in between.
          </p>
        </div>
      </section>

      <PhotoGallery initialRoom={room} />
    </>
  );
}
