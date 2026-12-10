import Image from "next/image";
import { site } from "@/lib/site";

/** Centered PH monogram that sits on the seam between two homepage sections. */
export function LogoStamp() {
  return (
    <div id="home-ph-stamp" className="relative z-20 h-0" aria-hidden>
      <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-[4.75rem] w-[4.75rem] items-center justify-center bg-linen p-1.5 shadow-[0_10px_28px_color-mix(in_srgb,var(--color-walnut)_22%,transparent)] sm:h-[5.75rem] sm:w-[5.75rem] sm:p-2">
          <Image
            src={site.monogram.src}
            alt=""
            width={site.monogram.width}
            height={site.monogram.height}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
