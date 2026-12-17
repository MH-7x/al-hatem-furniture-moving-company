const pad = (n: number) => String(n).padStart(2, "0");

const MAX_NAME_CHARS = 60;

/** AHM-YYMMDD-HHMM from local time, e.g. AHM-261217-1432. */
export function makeQuoteNumber(d: Date): string {
  const yy = pad(d.getFullYear() % 100);
  return `AHM-${yy}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
}

/** `<CustomerName>.pdf`, safe on Windows, macOS, Android and iOS. */
export function pdfFileName(customerName: string, quoteNumber: string): string {
  const cleaned = customerName
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  const cut = Array.from(cleaned).slice(0, MAX_NAME_CHARS).join("");
  const base = cut.replace(/^[.-]+|[.-]+$/g, "");
  return `${base || quoteNumber}.pdf`;
}

/**
 * Digits-only number for wa.me, or null when it can't be trusted.
 * Local UAE formats are completed with 971; other countries need + or 00.
 */
export function whatsappNumber(raw: string): string | null {
  const explicitIntl = /^\s*(\+|00)/.test(raw);
  let digits = raw.replace(/\D/g, "");
  if (/^\s*00/.test(raw)) digits = digits.slice(2);

  if (explicitIntl) {
    if (/^9710\d{9}$/.test(digits)) digits = `971${digits.slice(4)}`;
    return digits.length >= 8 && digits.length <= 15 ? digits : null;
  }
  if (/^971\d{9}$/.test(digits)) return digits;
  if (/^0\d{9}$/.test(digits)) return `971${digits.slice(1)}`;
  if (/^5\d{8}$/.test(digits)) return `971${digits}`;
  return null;
}
