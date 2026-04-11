import { ArrowLeft, RotateCcw, ArrowRight } from "lucide-react";

interface NotebookControlsProps {
  onBack: () => void;
}

export function NotebookControls({ onBack }: NotebookControlsProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <button
        onClick={onBack}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50">
        <ArrowLeft size={16} strokeWidth={1.5} />
        <span>Back</span>
      </button>
      <div className="flex items-center gap-5">
        <button className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50">
          <RotateCcw size={16} strokeWidth={1.5} />
          <span>Redo It</span>
        </button>
        <button className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-neutral-900 bg-neutral-900 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-neutral-800">
          <span>Proceed</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
