export const LOOKBOOK_PAGE_WIDTH = 1545;
export const LOOKBOOK_PAGE_HEIGHT = 2000;

/** Printed catalog numbers: 01, then 03–70. There is no page 02. */
const PRINTED_PAGE_NUMBERS = [1, ...Array.from({ length: 68 }, (_, index) => index + 3)];

export type LookbookPage = {
  index: number;
  printed: number;
  file: string;
  src: string;
  srcSm: string;
  alt: string;
  width: number;
  height: number;
};

export const lookbookPages: LookbookPage[] = PRINTED_PAGE_NUMBERS.map((printed, i) => {
  const file = `page-${String(printed).padStart(2, "0")}.jpg`;
  return {
    index: i + 1,
    printed,
    file,
    src: `/lookbook/${file}`,
    srcSm: `/lookbook/sm/${file}`,
    alt: `Pine Hill Building Co. Personal Choices Catalog, page ${i + 1}`,
    width: LOOKBOOK_PAGE_WIDTH,
    height: LOOKBOOK_PAGE_HEIGHT,
  };
});

export const LOOKBOOK_PAGE_COUNT = lookbookPages.length;
