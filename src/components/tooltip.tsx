export function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className="animate-in fade-in slide-in-from-bottom-0.5 absolute bottom-full left-0 mb-1.5 hidden transition-all group-hover:block">
        <div className="rounded-xl border border-neutral-200 bg-white px-3 py-1 text-sm font-medium whitespace-nowrap text-neutral-400">
          {content}
        </div>
      </div>
    </div>
  );
}
