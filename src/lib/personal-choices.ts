import { rooms, type GalleryPhoto } from "@/lib/gallery";

const CHAPTER_SLUGS = [
  "kitchens-sculleries",
  "bathrooms",
  "interior-style",
  "fireplaces",
] as const;

const PER_CHAPTER = 8;

export type ChoicePhoto = GalleryPhoto & { chapter: string; chapterSlug: string };

export type ChoiceChapter = {
  slug: string;
  label: string;
  photos: ChoicePhoto[];
};

export const choiceChapters: ChoiceChapter[] = CHAPTER_SLUGS.map((slug) => {
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return null;
  return {
    slug: room.slug,
    label: room.label,
    photos: room.photos.slice(0, PER_CHAPTER).map((photo) => ({
      ...photo,
      chapter: room.label,
      chapterSlug: room.slug,
    })),
  };
}).filter((chapter): chapter is ChoiceChapter => Boolean(chapter));

export const choicePhotos: ChoicePhoto[] = choiceChapters.flatMap((chapter) => chapter.photos);
