import Image from "next/image";
import { site } from "@/lib/site";

export function MonogramBar() {
  return (
    <div className="relative z-10 bg-walnut" aria-hidden>
      <div className="h-11 sm:h-12" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-linen p-1.5">
        <Image
          src={site.monogram.src}
          alt=""
          width={site.monogram.width}
          height={site.monogram.height}
          className="h-16 w-16 object-contain sm:h-[4.5rem] sm:w-[4.5rem]"
        />
      </div>
    </div>
  );
}
