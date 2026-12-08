import Image from "next/image";
import { rooms } from "@/lib/data";

export const metadata = { title: "Photo Gallery" };

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  const selected = rooms.find((item) => item.slug === room) || rooms[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-4xl text-primary">Photo Gallery</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {rooms.map((item) => (
          <a
            key={item.slug}
            href={`/gallery/?room=${item.slug}`}
            className={`min-h-11 px-4 py-2 text-sm font-semibold ${
              item.slug === selected?.slug
                ? "bg-evergreen text-on-dark"
                : "bg-surface text-foreground"
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>
      {selected ? (
        <div className="relative mt-8 aspect-[16/10]">
          <Image src={selected.photo.src} alt={selected.photo.alt} fill className="object-cover" sizes="100vw" />
        </div>
      ) : null}
    </div>
  );
}
