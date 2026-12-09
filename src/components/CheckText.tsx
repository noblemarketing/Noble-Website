import type { ReactNode } from "react";

const CHECK = /(\[check:[^\]]+\])/g;

export function CheckText({ text }: { text: string }): ReactNode {
  const parts = text.split(CHECK);
  return parts.map((part, index) => {
    const match = part.match(/^\[check:\s*(.*)\]$/);
    if (!match) return part;
    return (
      <span key={`check-${index}`}>
        <span className="placeholder-mark">check</span>
        <span className="text-[0.85em] text-gold">{match[1]}</span>
      </span>
    );
  });
}
