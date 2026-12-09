import Image from "next/image";
import { site } from "@/lib/site";

export function MonogramBar() {
  return (
    <div className="relative z-10 flex items-center justify-center bg-walnut py-3.5 sm:py-4" aria-hidden>
      <div className="bg-on-dark p-1">
        <Image
          src={site.monogram.src}
          alt=""
          width={site.monogram.width}
          height={site.monogram.height}
          className="h-11 w-11 object-contain sm:h-12 sm:w-12"
        />
      </div>
    </div>
  );
}
