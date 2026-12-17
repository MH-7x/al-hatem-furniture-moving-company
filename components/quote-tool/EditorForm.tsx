"use client";

import type { ReactNode } from "react";
import type { QuoteDraft } from "@/lib/quote/draft";
import { ItemsEditor } from "./ItemsEditor";

type Props = {
  draft: QuoteDraft;
  onChange: (patch: Partial<QuoteDraft>) => void;
};

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="qt-field">
      <label className="qt-label" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function EditorForm({ draft, onChange }: Props) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      autoComplete="off"
      aria-label="Quotation details"
    >
      <h2 className="qt-heading">Customer</h2>
      <Field id="customer-name" label="Name">
        <input
          id="customer-name"
          className="qt-input"
          value={draft.customerName}
          onChange={(e) => onChange({ customerName: e.target.value })}
          placeholder="Sara Ahmed"
          autoComplete="off"
        />
      </Field>
      <Field id="customer-phone" label="Phone (used for WhatsApp)">
        <input
          id="customer-phone"
          className="qt-input"
          type="tel"
          inputMode="tel"
          value={draft.customerPhone}
          onChange={(e) => onChange({ customerPhone: e.target.value })}
          placeholder="050 123 4567"
          autoComplete="off"
        />
      </Field>

      <h2 className="qt-heading">Move</h2>
      <Field id="from-area" label="Moving from">
        <input
          id="from-area"
          className="qt-input"
          value={draft.fromArea}
          onChange={(e) => onChange({ fromArea: e.target.value })}
          placeholder="Dubai Marina"
          autoComplete="off"
        />
      </Field>
      <Field id="from-address" label="Full address (optional)">
        <input
          id="from-address"
          className="qt-input"
          value={draft.fromAddress}
          onChange={(e) => onChange({ fromAddress: e.target.value })}
          placeholder="Marina Gate 1, Apt 2204"
          autoComplete="off"
        />
      </Field>
      <Field id="to-area" label="Moving to">
        <input
          id="to-area"
          className="qt-input"
          value={draft.toArea}
          onChange={(e) => onChange({ toArea: e.target.value })}
          placeholder="Business Bay"
          autoComplete="off"
        />
      </Field>
      <Field id="to-address" label="Full address (optional)">
        <input
          id="to-address"
          className="qt-input"
          value={draft.toAddress}
          onChange={(e) => onChange({ toAddress: e.target.value })}
          placeholder="Bay Square, Tower 3"
          autoComplete="off"
        />
      </Field>
      <Field id="moving-day" label="Moving day">
        <input
          id="moving-day"
          className="qt-input"
          type="date"
          value={draft.movingDay}
          onChange={(e) => onChange({ movingDay: e.target.value })}
        />
      </Field>

      <h2 className="qt-heading">Items</h2>
      <ItemsEditor items={draft.items} onChange={(items) => onChange({ items })} />

      <h2 className="qt-heading">Notes</h2>
      <Field id="notes" label="Printed on the quote when filled in">
        <textarea
          id="notes"
          className="qt-input"
          value={draft.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          placeholder="Includes dismantling and reassembly of beds and wardrobes."
        />
      </Field>

      <h2 className="qt-heading">Quote number and date</h2>
      <div className="grid grid-cols-2 gap-2">
        <Field id="quote-number" label="Quote no.">
          <input
            id="quote-number"
            className="qt-input"
            value={draft.quoteNumber}
            onChange={(e) => onChange({ quoteNumber: e.target.value })}
            autoComplete="off"
          />
        </Field>
        <Field id="quote-date" label="Date">
          <input
            id="quote-date"
            className="qt-input"
            type="date"
            value={draft.date}
            onChange={(e) => onChange({ date: e.target.value })}
          />
        </Field>
      </div>
    </form>
  );
}
