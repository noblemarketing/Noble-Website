import Link from "next/link";
import { CheckText } from "@/components/CheckText";
import type { PortableBlock } from "@/lib/portable";

export function PortableBody({
  value,
  className,
}: {
  value: PortableBlock[];
  className?: string;
}) {
  return (
    <div className={className}>
      {value.map((block) => {
        const defs = new Map((block.markDefs ?? []).map((def) => [def._key, def]));
        return (
          <p key={block._key} className="mt-4 first:mt-0">
            {block.children.map((span, index) => {
              const content = <CheckText key={span._key ?? index} text={span.text} />;
              const linkMark = (span.marks ?? []).find((mark) => defs.get(mark)?._type === "link");
              const href = linkMark ? defs.get(linkMark)?.href : undefined;
              if (!href) return content;
              const internal = href.startsWith("/");
              if (internal) {
                return (
                  <Link key={span._key ?? index} href={href} className="link font-semibold">
                    <CheckText text={span.text} />
                  </Link>
                );
              }
              return (
                <a
                  key={span._key ?? index}
                  href={href}
                  className="link font-semibold"
                  rel="noopener noreferrer"
                >
                  <CheckText text={span.text} />
                </a>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
