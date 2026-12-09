import Image from "next/image";
import { site } from "@/lib/site";

export function MonogramBar() {
  return (
    <div className="relative z-10 bg-walnut" aria-hidden>
      <div className="h-12 sm:h-14" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-linen p-2">
        <Image
          src={site.monogram.src}
          alt={site.monogram.alt}
          width={site.monogram.width}
          height={site.monogram.height}
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
        />
      </div>
    </div>
  );
}
