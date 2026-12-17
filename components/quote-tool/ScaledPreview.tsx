"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Shrinks a fixed-width page to fit its container, never above 100%. */
export function ScaledPreview({
  children,
  pageWidth = 794,
}: {
  children: ReactNode;
  pageWidth?: number;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 1, height: 1123 });

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    // ResizeObserver fires once on observe, so no separate first measurement.
    const observer = new ResizeObserver(() => {
      setBox({
        scale: Math.min(1, o.clientWidth / pageWidth),
        height: i.offsetHeight,
      });
    });
    observer.observe(o);
    observer.observe(i);
    return () => observer.disconnect();
  }, [pageWidth]);

  return (
    <div ref={outer} className="w-full">
      <div
        style={{
          width: pageWidth * box.scale,
          height: box.height * box.scale,
          margin: "0 auto",
        }}
      >
        <div
          ref={inner}
          style={{
            width: pageWidth,
            transform: `scale(${box.scale})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
