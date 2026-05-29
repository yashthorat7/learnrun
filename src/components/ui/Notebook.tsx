import { ReactNode } from "react";

const BINDER_RINGS = [0, 1, 2];

const PASTEL_COVERS = ["#fda4af", "#fed7aa", "#fde047", "#bae6fd"];

export function Notebook({ children, title }: { children: ReactNode; title?: string }) {
  let coverColor = "#fef3c7";
  if (title && title.trim().length > 0) {
    const cleanTitle = title.trim();
    const firstLetter = cleanTitle[0].toLowerCase();
    const code = firstLetter.charCodeAt(0);
    coverColor = PASTEL_COVERS[code % 4];
  }

  return (
    <div className="relative w-full max-w-5xl">
      <div
        className="relative overflow-hidden rounded-4xl border border-neutral-200 p-3"
        style={{ backgroundColor: coverColor }}>
        <div className="absolute inset-y-0 left-1/2 z-20 hidden -translate-x-1/2 flex-col justify-between py-12 sm:flex">
          {BINDER_RINGS.map((i) => (
            <div key={i} className="relative flex items-center justify-center">
              <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
              <div className="z-10 -mx-3 h-2.5 w-14 rounded-full bg-neutral-200" />
              <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-12 sm:hidden">
          {BINDER_RINGS.map((i) => (
            <div key={i} className="relative flex flex-col items-center justify-center">
              <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
              <div className="z-10 -my-3 h-14 w-2.5 rounded-full bg-neutral-200" />
              <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
            </div>
          ))}
        </div>
        <div className="flex h-[700px] flex-col gap-3 sm:flex-row">{children}</div>
      </div>
    </div>
  );
}

export function NotebookPage({
  title,
  children,
  side,
}: {
  title?: ReactNode;
  children: ReactNode;
  side: "left" | "right";
}) {
  const isLeft = side === "left";
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-neutral-300 bg-white">
      {title && (
        <div
          className={`py-4 text-center text-[20px] font-bold text-neutral-900 ${isLeft ? "pr-12 pl-4" : "pr-4 pl-12"}`}>
          {title}
        </div>
      )}
      <div className={`hide-scrollbar flex-1 overflow-y-auto pb-4 ${isLeft ? "pr-12 pl-4" : "pr-4 pl-12"}`}>
        {children}
      </div>
    </div>
  );
}
