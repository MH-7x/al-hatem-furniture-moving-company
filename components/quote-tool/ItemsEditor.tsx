"use client";

import { useEffect, useState } from "react";
import { newItem, type QuoteItem } from "@/lib/quote/draft";
import { formatMoney, lineAmount } from "@/lib/quote/money";

type Props = {
  items: QuoteItem[];
  onChange: (items: QuoteItem[]) => void;
};

export function ItemsEditor({ items, onChange }: Props) {
  const [focusId, setFocusId] = useState<string | null>(null);

  // After "Add item", put the cursor in the new description so the phone
  // keyboard opens straight away.
  useEffect(() => {
    if (focusId) document.getElementById(`item-desc-${focusId}`)?.focus();
  }, [focusId]);

  const patch = (id: string, change: Partial<QuoteItem>) =>
    onChange(items.map((item) => (item.id === id ? { ...item, ...change } : item)));

  const remove = (id: string) => {
    const rest = items.filter((item) => item.id !== id);
    onChange(rest.length > 0 ? rest : [newItem()]);
  };

  const add = () => {
    const item = newItem();
    onChange([...items, item]);
    setFocusId(item.id);
  };

  return (
    <div>
      {items.map((item, index) => (
        <div className="qt-item" key={item.id}>
          <div className="qt-field">
            <label className="qt-label" htmlFor={`item-desc-${item.id}`}>
              Description
            </label>
            <input
              id={`item-desc-${item.id}`}
              className="qt-input"
              value={item.description}
              onChange={(e) => patch(item.id, { description: e.target.value })}
              placeholder={index === 0 ? "3-bedroom villa move, 2 trucks" : ""}
              autoComplete="off"
            />
          </div>
          <div className="grid grid-cols-[76px_minmax(0,1fr)] gap-2">
            <div>
              <label className="qt-label" htmlFor={`item-qty-${item.id}`}>
                Qty
              </label>
              <input
                id={`item-qty-${item.id}`}
                className="qt-input"
                inputMode="decimal"
                value={item.qty}
                onChange={(e) => patch(item.id, { qty: e.target.value })}
                placeholder="1"
                autoComplete="off"
              />
            </div>
            <div>
              <label className="qt-label" htmlFor={`item-price-${item.id}`}>
                Unit price, AED
              </label>
              <input
                id={`item-price-${item.id}`}
                className="qt-input"
                inputMode="decimal"
                value={item.unitPrice}
                onChange={(e) => patch(item.id, { unitPrice: e.target.value })}
                placeholder="0.00"
                autoComplete="off"
              />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between text-[13px]">
            <button
              type="button"
              className="qt-link"
              onClick={() => remove(item.id)}
              aria-label={`Remove item ${index + 1}`}
            >
              Remove
            </button>
            <span className="text-[#5c5c5c]">
              Amount{" "}
              <b className="text-[16px] font-semibold text-black">
                {formatMoney(lineAmount(item))}
              </b>
            </span>
          </div>
        </div>
      ))}
      <button type="button" className="qt-btn qt-btn--line mt-3 w-full" onClick={add}>
        Add item
      </button>
    </div>
  );
}
