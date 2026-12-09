import { PhotoGallery } from "@/components/PhotoGallery";

export const metadata = { title: "Photo Gallery" };

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  return <PhotoGallery initialRoom={room} />;
}
