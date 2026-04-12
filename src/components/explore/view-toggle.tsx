import { LayoutGrid, List } from "lucide-react";

type ViewMode = "grid" | "list";

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div className="flex rounded-xl border border-neutral-200 bg-white p-1">
      <button
        onClick={() => onChange("grid")}
        className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all ${
          mode === "grid" ? "bg-neutral-900 text-white" : "text-neutral-600 hover:text-neutral-900"
        }`}>
        <LayoutGrid size={14} strokeWidth={1.5} />
        Grid
      </button>
      <button
        onClick={() => onChange("list")}
        className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all ${
          mode === "list" ? "bg-neutral-900 text-white" : "text-neutral-600 hover:text-neutral-900"
        }`}>
        <List size={14} strokeWidth={1.5} />
        List
      </button>
    </div>
  );
}
