// components/GTM.tsx
"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { QUOTE_TOOL_SLUG } from "@/lib/quote/path";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-K5DWVBX4";

const GTM: React.FC = () => {
  const pathname = usePathname();
  // The private quote builder must not report to analytics.
  if (pathname?.startsWith(`/${QUOTE_TOOL_SLUG}`)) return null;

  return (
    <>
      {/* Google Tag Manager Script */}
      <Script id="gtm-script" strategy="lazyOnload">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `}
      </Script>
    </>
  );
};

export default GTM;
