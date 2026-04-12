export function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className="animate-in fade-in zoom-in-95 fill-mode-both pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 hidden -translate-x-1/2 opacity-0 transition-all duration-200 group-hover:block group-hover:opacity-100">
        <div className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-neutral-500 shadow-sm">
          {content}
        </div>
      </div>
    </div>
  );
}
