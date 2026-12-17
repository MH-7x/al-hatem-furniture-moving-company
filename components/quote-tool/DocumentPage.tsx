import type { Ref } from "react";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { BUSINESS } from "@/lib/constants";
import type { QuoteDraft } from "@/lib/quote/draft";
import { longDate, weekdayDate } from "@/lib/quote/dates";
import { formatMoney, lineAmount, parseAmount, quoteTotal } from "@/lib/quote/money";
import "./document.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: "500",
  display: "swap",
});

type Props = { draft: QuoteDraft; ref?: Ref<HTMLDivElement> };

/** The quotation exactly as it is printed into the PDF. */
export function DocumentPage({ draft, ref }: Props) {
  const rows = draft.items.filter(
    (item) => item.description.trim() !== "" || lineAmount(item) > 0,
  );
  const total = quoteTotal(draft.items);
  const name = draft.customerName.trim();
  const phone = draft.customerPhone.trim();
  const notes = draft.notes.trim();
  const showRoute = draft.fromArea.trim() !== "" || draft.toArea.trim() !== "";
  const day = weekdayDate(draft.movingDay);

  return (
    <div className="qd-page" ref={ref}>
      <div className="qd-top">
        {/* A plain img keeps the logo capturable when the page is rasterised. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="qd-logo"
          src="/images/global/al-hatem-logo-light.svg"
          alt={BUSINESS.name}
        />
        <dl className="qd-meta">
          <dt>Quote no.</dt>
          <dd>{draft.quoteNumber}</dd>
          <dt>Date</dt>
          <dd>{longDate(draft.date)}</dd>
        </dl>
      </div>

      <div className="qd-for">
        <div className="qd-muted">{name ? "Quotation for" : "Quotation"}</div>
        {(name || phone) && (
          <div>
            {name && <strong>{name}</strong>}
            {name && phone && ", "}
            {phone}
          </div>
        )}
      </div>

      {showRoute && (
        <div className="qd-route">
          <div>
            <div className="qd-muted">Moving from</div>
            <div className="qd-place">{draft.fromArea.trim()}</div>
            <div>{draft.fromAddress.trim()}</div>
          </div>
          <svg
            className="qd-route-line"
            viewBox="0 0 56 12"
            width="56"
            height="12"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="50" y2="6" stroke="#000" strokeWidth="1.5" />
            <circle cx="5" cy="6" r="4" fill="#000" />
            <circle cx="51" cy="6" r="4" fill="#000" />
          </svg>
          <div className="qd-route-end--to">
            <div className="qd-muted">Moving to</div>
            <div className="qd-place">{draft.toArea.trim()}</div>
            <div>{draft.toAddress.trim()}</div>
          </div>
        </div>
      )}

      {day && (
        <div className="qd-day">
          Moving day: <strong>{day}</strong>
        </div>
      )}

      <table className="qd-table">
        <thead>
          <tr>
            <th className="qd-qty">Qty</th>
            <th>Description</th>
            <th className="qd-num">Unit price</th>
            <th className="qd-num">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>
              <td className="qd-qty">{item.qty.trim() || (parseAmount(item.unitPrice) > 0 ? "1" : "")}</td>
              <td className="qd-desc">{item.description.trim()}</td>
              <td className="qd-num">
                {item.unitPrice.trim() ? formatMoney(parseAmount(item.unitPrice)) : ""}
              </td>
              <td className="qd-num qd-amount">{formatMoney(lineAmount(item))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="qd-total">
        <span>Total, AED</span>
        <span className="qd-total-figure">{formatMoney(total)}</span>
      </div>

      {notes && (
        <div className="qd-notes">
          <strong>Notes</strong>
          <br />
          {notes}
        </div>
      )}

      <div className="qd-spacer" />

      <div className="qd-footer">
        <div>
          {BUSINESS.phoneDisplay}
          <br />
          {BUSINESS.email}
          <br />
          {BUSINESS.addressFull}
        </div>
        <div className={`qd-arabic ${arabic.className}`} lang="ar">
          {BUSINESS.arabicName}
        </div>
      </div>
    </div>
  );
}
