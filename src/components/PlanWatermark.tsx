import Image from "next/image";

export function PlanWatermark({
  src,
  className = "",
  imageClassName = "object-contain object-center",
}: {
  src: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <Image src={src} alt="" fill sizes="100vw" className={imageClassName} />
    </div>
  );
}
