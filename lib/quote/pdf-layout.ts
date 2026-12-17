/** A4 at 96 dpi. The quotation page is 794px wide, so one page is 1122px tall. */
export const PAGE_HEIGHT_PX = 1122;
/** Blank space kept above and below the content of multi-page quotes. */
export const PAGE_MARGIN_PX = 40;

/** Never end a page with a chunk this small, or it is a sliver, not a page. */
const MIN_CHUNK_PX = 100;
/** Rounding noise allowed before a one-page quote counts as two. */
const ROUNDING_PX = 2;

export type PagePlan = {
  /** Where this page's slice starts in the rendered quotation. */
  offsetPx: number;
  heightPx: number;
  /** Blank space above the slice when it is drawn on the page. */
  topPx: number;
};

/**
 * Splits the rendered quotation into A4 pages. A quote that fits one page is
 * one full page. Longer quotes get a top and bottom margin on every page and
 * break at the last row edge that fits, so a row is never cut in half. Without
 * a usable edge it falls back to a hard cut.
 */
export function planPages(
  contentHeightPx: number,
  breakPointsPx: number[],
  pageHeightPx: number = PAGE_HEIGHT_PX,
  marginPx: number = PAGE_MARGIN_PX,
): PagePlan[] {
  if (!(contentHeightPx > 0)) return [{ offsetPx: 0, heightPx: 0, topPx: 0 }];
  if (contentHeightPx <= pageHeightPx + ROUNDING_PX) {
    return [{ offsetPx: 0, heightPx: Math.min(contentHeightPx, pageHeightPx), topPx: 0 }];
  }

  const pages: PagePlan[] = [];
  let start = 0;
  while (start < contentHeightPx) {
    const first = pages.length === 0;
    const room = first ? pageHeightPx - marginPx : pageHeightPx - 2 * marginPx;
    const topPx = first ? 0 : marginPx;
    const limit = start + room;
    if (contentHeightPx <= limit + ROUNDING_PX) {
      pages.push({ offsetPx: start, heightPx: contentHeightPx - start, topPx });
      break;
    }
    const fits = breakPointsPx.filter((b) => b > start + MIN_CHUNK_PX && b <= limit);
    const end = fits.length > 0 ? Math.max(...fits) : limit;
    pages.push({ offsetPx: start, heightPx: end - start, topPx });
    start = end;
  }
  return pages;
}
