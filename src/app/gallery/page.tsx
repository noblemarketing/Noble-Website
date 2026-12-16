import Image from "next/image";
import { PhotoGallery } from "@/components/PhotoGallery";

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
          <h1 className="font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            Photo Gallery
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:mt-5 sm:text-base lg:text-lg">
            Kitchens, baths, exteriors, and the rooms in between.
          </p>
        </div>
      </section>

      <PhotoGallery initialRoom={room} />
    </>
  );
}
