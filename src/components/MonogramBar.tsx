import Image from "next/image";
import { site } from "@/lib/site";

export function MonogramBar() {
  const logo = site.logos.stackedLight;

  return (
    <div className="relative z-10 flex items-center justify-center bg-walnut py-8 sm:py-10">
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className="h-36 w-auto object-contain sm:h-44"
      />
    </div>
  );
}
