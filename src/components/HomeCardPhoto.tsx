import Image from "next/image";
import { StatusBadge } from "@/components/StatusBadge";
import { type Home, homeHoverPhoto } from "@/lib/data";

export function HomeCardPhoto({
  home,
  sizes,
}: {
  home: Home;
  sizes: string;
}) {
  const hover = homeHoverPhoto(home);
  return (
    <div className="relative aspect-[4/3] overflow-hidden">
      <Image
        src={home.photo.src}
        alt={home.photo.alt}
        fill
        sizes={sizes}
        className={`object-cover${hover ? " transition-opacity duration-500 group-hover:opacity-0" : ""}`}
      />
      {hover ? (
        <Image
          src={hover.src}
          alt=""
          fill
          sizes={sizes}
          className="pointer-events-none object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      ) : null}
      <StatusBadge status={home.status} className="absolute left-3 top-3 z-10" />
    </div>
  );
}
