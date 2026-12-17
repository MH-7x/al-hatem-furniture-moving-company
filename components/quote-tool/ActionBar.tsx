"use client";

import { Download, MessageCircle } from "lucide-react";

type Props = {
  totalText: string;
  canSend: boolean;
  busy: boolean;
  error: string | null;
  /** Set when the browser blocked the WhatsApp window. */
  whatsappLink: string | null;
  onDownload: () => void;
  onWhatsApp: () => void;
  className?: string;
};

/** Running total plus the two actions. Rendered once per breakpoint. */
export function ActionBar({
  totalText,
  canSend,
  busy,
  error,
  whatsappLink,
  onDownload,
  onWhatsApp,
  className = "",
}: Props) {
  const disabled = !canSend || busy;
  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[14px] text-[#3a3a3a]">Total</span>
        <span className="qt-total">{totalText}</span>
      </div>
      {!canSend && (
        <p className="mb-2 text-[12px] text-[#5c5c5c]">
          Add an item with a price to download or share.
        </p>
      )}
      {error && (
        <p role="alert" className="mb-2 text-[12px] text-[#a40000]">
          {error}
        </p>
      )}
      {whatsappLink && (
        <p className="mb-2 text-[13px]">
          PDF saved.{" "}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-black underline"
          >
            Open WhatsApp
          </a>
        </p>
      )}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="qt-btn qt-btn--dark"
          disabled={disabled}
          onClick={onDownload}
        >
          <Download size={16} aria-hidden="true" />
          {busy ? "Preparing" : "Download PDF"}
        </button>
        <button
          type="button"
          className="qt-btn qt-btn--wa"
          disabled={disabled}
          onClick={onWhatsApp}
        >
          <MessageCircle size={16} aria-hidden="true" />
          WhatsApp
        </button>
      </div>
    </div>
  );
}
