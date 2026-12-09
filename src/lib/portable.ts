export type PortableMarkDef = {
  _key: string;
  _type: string;
  href?: string;
};

export type PortableSpan = {
  _type: "span";
  _key?: string;
  text: string;
  marks?: string[];
};

export type PortableBlock = {
  _type: "block";
  _key: string;
  style?: string;
  markDefs?: PortableMarkDef[];
  children: PortableSpan[];
};

export function portableToPlain(blocks: PortableBlock[] | undefined): string {
  if (!blocks?.length) return "";
  return blocks
    .map((block) =>
      (block.children ?? [])
        .map((child) => child.text)
        .join("")
        .trim(),
    )
    .filter(Boolean)
    .join(" ");
}

export function portableContainsCheck(blocks: PortableBlock[] | undefined): boolean {
  return portableToPlain(blocks).includes("[check");
}

let key = 0;
export function block(text: string, links?: { text: string; href: string }[]): PortableBlock {
  key += 1;
  const markDefs: PortableMarkDef[] = [];
  const children: PortableSpan[] = [];

  if (!links?.length) {
    children.push({ _type: "span", _key: `${key}-s0`, text, marks: [] });
  } else {
    let remaining = text;
    let span = 0;
    for (const link of links) {
      const at = remaining.indexOf(link.text);
      if (at < 0) continue;
      const before = remaining.slice(0, at);
      if (before) {
        children.push({ _type: "span", _key: `${key}-s${span++}`, text: before, marks: [] });
      }
      const markKey = `${key}-l${markDefs.length}`;
      markDefs.push({ _key: markKey, _type: "link", href: link.href });
      children.push({
        _type: "span",
        _key: `${key}-s${span++}`,
        text: link.text,
        marks: [markKey],
      });
      remaining = remaining.slice(at + link.text.length);
    }
    if (remaining) {
      children.push({ _type: "span", _key: `${key}-s${span++}`, text: remaining, marks: [] });
    }
  }

  return {
    _type: "block",
    _key: `b${key}`,
    style: "normal",
    markDefs,
    children,
  };
}
