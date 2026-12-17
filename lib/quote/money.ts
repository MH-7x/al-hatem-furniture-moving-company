const MAX_AMOUNT = 1e9;

const ARABIC_DIGITS: Record<string, string> = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
  "٫": ".",
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
  "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
};

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Reads what a person typed into a qty or price box. Never returns NaN. */
export function parseAmount(raw: string): number {
  const cleaned = raw
    .replace(/[٠-٩۰-۹٫]/g, (d) => ARABIC_DIGITS[d])
    .replace(/[,\s٬]/g, "");
  if (!/^(\d+(\.\d+)?|\.\d+)$/.test(cleaned)) return 0;
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return 0;
  return Math.min(n, MAX_AMOUNT);
}

export function formatMoney(n: number): string {
  return round2(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Quantity used for pricing: an empty qty box means one, a typed 0 stays 0. */
export function effectiveQty(item: { qty: string; unitPrice: string }): number {
  return item.qty.trim() === "" ? 1 : parseAmount(item.qty);
}

export function lineAmount(item: { qty: string; unitPrice: string }): number {
  return round2(effectiveQty(item) * parseAmount(item.unitPrice));
}

export function quoteTotal(
  items: { qty: string; unitPrice: string }[],
): number {
  return round2(items.reduce((sum, item) => sum + lineAmount(item), 0));
}
