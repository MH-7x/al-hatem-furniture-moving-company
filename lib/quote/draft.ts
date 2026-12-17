import { toIsoDate } from "./dates.ts";
import { makeQuoteNumber } from "./identity.ts";
import { lineAmount } from "./money.ts";

export type QuoteItem = {
  id: string;
  description: string;
  qty: string;
  unitPrice: string;
};

export type QuoteDraft = {
  quoteNumber: string;
  /** YYYY-MM-DD */
  date: string;
  customerName: string;
  customerPhone: string;
  fromArea: string;
  fromAddress: string;
  toArea: string;
  toAddress: string;
  /** YYYY-MM-DD, or "" when not set */
  movingDay: string;
  items: QuoteItem[];
  notes: string;
};

function makeId(): string {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return `i${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function newItem(): QuoteItem {
  return { id: makeId(), description: "", qty: "", unitPrice: "" };
}

export function emptyDraft(now: Date): QuoteDraft {
  return {
    quoteNumber: makeQuoteNumber(now),
    date: toIsoDate(now),
    customerName: "",
    customerPhone: "",
    fromArea: "",
    fromAddress: "",
    toArea: "",
    toAddress: "",
    movingDay: "",
    items: [newItem()],
    notes: "",
  };
}

export function hasPricedItem(d: QuoteDraft): boolean {
  return d.items.some((item) => lineAmount(item) > 0);
}

/** True when nothing the owner would care about has been typed yet. */
export function isBlankDraft(d: QuoteDraft): boolean {
  const texts = [
    d.customerName, d.customerPhone, d.fromArea, d.fromAddress,
    d.toArea, d.toAddress, d.movingDay, d.notes,
  ];
  if (texts.some((t) => t.trim() !== "")) return false;
  return d.items.every(
    (i) => i.description.trim() === "" && i.qty.trim() === "" && i.unitPrice.trim() === "",
  );
}
