import { PAGE_HEIGHT_PX, planPages } from "@/lib/quote/pdf-layout";

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

let warmedUp = false;

/** Bottom edges of every block and table row, in page pixels: safe places to break. */
function breakPoints(node: HTMLElement): number[] {
  const top = node.getBoundingClientRect().top;
  const blocks = Array.from(node.children).filter(
    (el) => el.tagName !== "TABLE" && !el.classList.contains("qd-spacer"),
  );
  const rows = Array.from(node.querySelectorAll("tbody tr"));
  return [...blocks, ...rows].map((el) => el.getBoundingClientRect().bottom - top);
}

/**
 * Rasterises the quotation page and places it on A4 pages (further pages when
 * the quote is longer than one, broken between rows and with margins). One
 * source of truth: the page you preview is the page you send. The PDF
 * libraries load only when this is called.
 */
export async function buildPdf(node: HTMLElement): Promise<Blob> {
  const [{ toCanvas }, { jsPDF }] = await Promise.all([
    import("html-to-image"),
    import("jspdf"),
  ]);
  await document.fonts.ready;

  const options = { pixelRatio: 2, backgroundColor: "#ffffff" };
  // The very first capture can miss freshly loaded fonts and images; after
  // that one throwaway render the browser has them cached.
  if (!warmedUp) {
    await toCanvas(node, options);
    warmedUp = true;
  }
  const canvas = await toCanvas(node, options);

  const pxPerCssPx = canvas.width / node.offsetWidth;
  const pages = planPages(node.scrollHeight, breakPoints(node));

  const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  pages.forEach((page, index) => {
    const sheet = document.createElement("canvas");
    sheet.width = canvas.width;
    sheet.height = Math.round(PAGE_HEIGHT_PX * pxPerCssPx);
    const ctx = sheet.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, sheet.width, sheet.height);
    const sliceHeight = Math.round(page.heightPx * pxPerCssPx);
    ctx.drawImage(
      canvas,
      0,
      Math.round(page.offsetPx * pxPerCssPx),
      canvas.width,
      sliceHeight,
      0,
      Math.round(page.topPx * pxPerCssPx),
      canvas.width,
      sliceHeight,
    );
    if (index > 0) pdf.addPage("a4", "portrait");
    pdf.addImage(sheet.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM);
  });
  return pdf.output("blob");
}

export function savePdf(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/**
 * Opens the phone's share sheet with the PDF attached. Returns false when this
 * device can't do that (desktops, older browsers), so the caller can fall back.
 * Cancelling the sheet counts as handled.
 */
export async function sharePdf(
  blob: Blob,
  fileName: string,
  text: string,
): Promise<boolean> {
  const touchDevice = window.matchMedia("(pointer: coarse)").matches;
  const file = new File([blob], fileName, { type: "application/pdf" });
  if (!touchDevice || !navigator.canShare?.({ files: [file] })) return false;
  try {
    await navigator.share({ files: [file], text });
    return true;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return true;
    return false;
  }
}
