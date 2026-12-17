import { emptyDraft, isBlankDraft, type QuoteDraft } from "./draft.ts";

export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export const DRAFT_KEY = "ahm-quote-draft-v1";

const STRING_FIELDS = [
  "quoteNumber",
  "date",
  "customerName",
  "customerPhone",
  "fromArea",
  "fromAddress",
  "toArea",
  "toAddress",
  "movingDay",
  "notes",
] as const;

const ITEM_FIELDS = ["id", "description", "qty", "unitPrice"] as const;

function isDraft(value: unknown): value is QuoteDraft {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  if (!STRING_FIELDS.every((k) => typeof v[k] === "string")) return false;
  if (!Array.isArray(v.items) || v.items.length === 0) return false;
  return v.items.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      ITEM_FIELDS.every(
        (k) => typeof (item as Record<string, unknown>)[k] === "string",
      ),
  );
}

/** The saved draft, or a fresh one. Never throws. */
export function loadDraft(storage: StorageLike | null, now: Date): QuoteDraft {
  try {
    const raw = storage?.getItem(DRAFT_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      // A blank draft carries yesterday's quote number and date: start fresh.
      if (isDraft(parsed) && !isBlankDraft(parsed)) return parsed;
    }
  } catch {
    // blocked storage or corrupt JSON: start fresh
  }
  return emptyDraft(now);
}

export function saveDraft(storage: StorageLike | null, draft: QuoteDraft): void {
  try {
    storage?.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // private mode or quota: the draft just isn't kept
  }
}

export function clearDraft(storage: StorageLike | null): void {
  try {
    storage?.removeItem(DRAFT_KEY);
  } catch {
    // nothing to clear
  }
}
