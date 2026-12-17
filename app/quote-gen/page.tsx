import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/quote-tool/QuoteBuilder";

// Private page: never indexed, never followed, never cached by search engines.
// The matching X-Robots-Tag header is set in next.config.ts.
export const metadata: Metadata = {
  title: "Quote builder",
  robots: { index: false, follow: false, nocache: true },
};

export default function QuoteDeskPage() {
  return <QuoteBuilder />;
}
