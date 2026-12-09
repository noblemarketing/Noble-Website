import { LookbookHero } from "@/components/LookbookHero";
import { PhotoGallery } from "@/components/PhotoGallery";

export const metadata = { title: "Our Homes" };

const kitchen = {
  src: "https://www.phbchomes.com/wp-content/uploads/2020/09/SL-050-Breckenridge-Kitchen-1.jpg",
  alt: "Kitchen in a Pine Hill Building Co. home",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  return (
    <>
      <LookbookHero image={kitchen} />
      <PhotoGallery initialRoom={room} />
    </>
  );
}
