"use client";

import { useEffect, useRef, useState } from "react";
import { BUSINESS } from "@/lib/constants";
import { emptyDraft, hasPricedItem, type QuoteDraft } from "@/lib/quote/draft";
import { pdfFileName, whatsappNumber } from "@/lib/quote/identity";
import { formatMoney, quoteTotal } from "@/lib/quote/money";
import {
  clearDraft,
  loadDraft,
  saveDraft,
  type StorageLike,
} from "@/lib/quote/storage";
import { whatsappMessage, whatsappUrl } from "@/lib/quote/whatsapp";
import { ActionBar } from "./ActionBar";
import { DocumentPage } from "./DocumentPage";
import { EditorForm } from "./EditorForm";
import { buildPdf, savePdf, sharePdf } from "./pdf";
import { ScaledPreview } from "./ScaledPreview";
import "./quote-tool.css";

type Tab = "edit" | "preview";

function browserStorage(): StorageLike | null {
  try {
    return window.localStorage;
  } catch {
    return null; // blocked (private mode, strict settings)
  }
}

export function QuoteBuilder() {
  const [draft, setDraft] = useState<QuoteDraft | null>(null);
  const [savedDraft, setSavedDraft] = useState<QuoteDraft | null>(null);
  const [tab, setTab] = useState<Tab>("edit");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const pdfNode = useRef<HTMLDivElement>(null);
  // A PDF made ahead of the tap, so Share runs inside the tap's user gesture.
  const pdfCache = useRef<{ draft: QuoteDraft; blob: Promise<Blob> } | null>(null);

  // The draft lives in this browser only, so it can't be read during the
  // server render. Load it once on mount.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft(loadDraft(browserStorage(), new Date()));
  }, []);

  // Keep the draft in this browser while the quote is being typed.
  useEffect(() => {
    if (!draft) return;
    const timer = setTimeout(() => {
      saveDraft(browserStorage(), draft);
      setSavedDraft(draft);
    }, 300);
    return () => clearTimeout(timer);
  }, [draft]);

  // Once typing pauses on a quote with a price, make the PDF in the background.
  // Phones only allow the share sheet shortly after a tap; a ready PDF means
  // the tap does not have to wait for the render.
  useEffect(() => {
    if (!draft || !hasPricedItem(draft)) {
      pdfCache.current = null;
      return;
    }
    const timer = setTimeout(() => {
      if (!pdfNode.current) return;
      const blob = buildPdf(pdfNode.current);
      pdfCache.current = { draft, blob };
      blob.catch(() => {
        if (pdfCache.current?.blob === blob) pdfCache.current = null;
      });
    }, 1200);
    return () => clearTimeout(timer);
  }, [draft]);

  if (!draft) {
    return (
      <div className="grid min-h-dvh place-items-center text-[14px] text-[#5c5c5c]">
        Loading
      </div>
    );
  }

  const update = (patch: Partial<QuoteDraft>) =>
    setDraft((current) => (current ? { ...current, ...patch } : current));

  const total = quoteTotal(draft.items);
  const totalText = `AED ${formatMoney(total)}`;
  const canSend = hasPricedItem(draft);
  const fileName = pdfFileName(draft.customerName, draft.quoteNumber);

  const startNewQuote = () => {
    if (!window.confirm("Start a new quote? This clears the current draft.")) return;
    clearDraft(browserStorage());
    setDraft(emptyDraft(new Date()));
    setError(null);
    setWhatsappLink(null);
    setTab("edit");
    window.scrollTo({ top: 0 });
  };

  const run = async (job: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    setWhatsappLink(null);
    try {
      await job();
    } catch {
      setError("Could not create the PDF. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const makePdf = () => {
    const cached = pdfCache.current;
    if (cached && cached.draft === draft) return cached.blob;
    if (!pdfNode.current) throw new Error("Quotation page is not ready");
    return buildPdf(pdfNode.current);
  };

  const onDownload = () =>
    run(async () => {
      savePdf(await makePdf(), fileName);
    });

  const onWhatsApp = () =>
    run(async () => {
      const blob = await makePdf();
      const message = whatsappMessage({
        customerName: draft.customerName,
        quoteNumber: draft.quoteNumber,
        totalText,
        company: BUSINESS.name,
      });
      if (await sharePdf(blob, fileName, message)) return;
      // No share sheet: save the PDF, then open WhatsApp so it can be attached.
      savePdf(blob, fileName);
      const url = whatsappUrl(whatsappNumber(draft.customerPhone), message);
      if (!window.open(url, "_blank", "noopener")) setWhatsappLink(url);
    });

  const actions = {
    totalText,
    canSend,
    busy,
    error,
    whatsappLink,
    onDownload,
    onWhatsApp,
  };

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#3a3a3a] lg:h-dvh">
      <header className="sticky top-0 z-30 flex h-[52px] shrink-0 items-center justify-between border-b border-[#e3e3e3] bg-white px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/global/al-hatem-logo-light.svg"
          alt={BUSINESS.name}
          className="h-7 w-auto"
        />
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-[#5c5c5c]" aria-live="polite">
            {draft === savedDraft ? "Draft saved" : "Saving"}
          </span>
          <button
            type="button"
            className="qt-btn qt-btn--line qt-btn--small"
            onClick={startNewQuote}
          >
            New quote
          </button>
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Quote view"
        className="sticky top-[52px] z-20 flex shrink-0 border-b border-[#e3e3e3] bg-white px-4 lg:hidden"
      >
        <button
          type="button"
          role="tab"
          id="tab-edit"
          aria-selected={tab === "edit"}
          aria-controls="panel-edit"
          className="qt-tab"
          onClick={() => setTab("edit")}
        >
          Edit
        </button>
        <button
          type="button"
          role="tab"
          id="tab-preview"
          aria-selected={tab === "preview"}
          aria-controls="panel-preview"
          className="qt-tab"
          onClick={() => setTab("preview")}
        >
          Preview
        </button>
      </div>

      <div className="min-h-0 flex-1 lg:grid lg:grid-cols-[minmax(380px,440px)_minmax(0,1fr)]">
        <section
          id="panel-edit"
          role="tabpanel"
          aria-labelledby="tab-edit"
          className={`${tab === "edit" ? "block" : "hidden"} px-4 pb-52 pt-4 lg:block lg:overflow-y-auto lg:border-r lg:border-[#e3e3e3] lg:px-6 lg:pb-10 lg:pt-6`}
        >
          <EditorForm draft={draft} onChange={update} />
        </section>

        <section
          id="panel-preview"
          role="tabpanel"
          aria-labelledby="tab-preview"
          className={`${tab === "preview" ? "block" : "hidden"} min-h-0 bg-[#ececec] pb-52 lg:flex lg:flex-col lg:pb-0`}
        >
          <div className="p-3 lg:min-h-0 lg:flex-1 lg:overflow-auto lg:p-8">
            <ScaledPreview>
              <DocumentPage draft={draft} />
            </ScaledPreview>
          </div>
          <ActionBar
            {...actions}
            className="hidden border-t border-[#d9d9d9] bg-white px-8 py-4 lg:block"
          />
        </section>
      </div>

      <ActionBar
        {...actions}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#d9d9d9] bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 lg:hidden"
      />

      {/* Full-size copy that the PDF is made from; never scaled, never seen. */}
      <div aria-hidden="true" className="pointer-events-none fixed left-[-10000px] top-0">
        <DocumentPage draft={draft} ref={pdfNode} />
      </div>
    </div>
  );
}
