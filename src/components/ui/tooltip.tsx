"use client";
import { useState, useRef, useEffect, useCallback, ReactNode } from "react";
import { createPortal } from "react-dom";
export function Tooltip({ children, content }: { children: ReactNode; content: string }) {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const update = useCallback(() => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: r.left + r.width / 2, y: r.top });
  }, []);
  useEffect(() => {
    if (show) update();
  }, [show, update]);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      className="flex items-center justify-center">
      {children}
      {show &&
        typeof window !== "undefined" &&
        createPortal(
          <div
            style={{ left: pos.x, top: pos.y }}
            className="pointer-events-none fixed z-[200] -translate-x-1/2 -translate-y-full pb-2">
            <div className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-neutral-500">
              {content}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
