import { GalleryGrid } from "@/components/GalleryGrid";
import { roomBySlug, rooms } from "@/lib/gallery";

export const metadata = { title: "Photo Gallery" };

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  const selected = roomBySlug(room);

  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto flex max-w-7xl gap-5 sm:gap-6">
        <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-4xl text-primary sm:text-5xl">Photo Gallery</h1>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Gallery categories">
            {rooms.map((item) => {
              const active = item.slug === selected.slug;
              return (
                <a
                  key={item.slug}
                  href={`/gallery/?room=${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-11 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${
                    active ? "bg-evergreen text-on-dark" : "bg-surface text-foreground hover:bg-primary/10"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <GalleryGrid photos={selected.photos} roomLabel={selected.label} />
        </div>
      </div>
    </section>
  );
}
