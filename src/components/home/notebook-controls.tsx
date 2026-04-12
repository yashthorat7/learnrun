import { ArrowLeft, RotateCcw, ArrowRight } from "lucide-react";

interface NotebookControlsProps {
  onBack: () => void;
  onRedo: () => void;
  onProceed: () => void;
  isLoading?: boolean;
}

export function NotebookControls({ onBack, onRedo, onProceed, isLoading }: NotebookControlsProps) {
  return (
    <div className={`flex w-full items-center justify-between ${isLoading ? "pointer-events-none opacity-50" : ""}`}>
      <button
        onClick={onBack}
        disabled={isLoading}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50">
        <ArrowLeft size={16} strokeWidth={1.5} />
        <span>Back</span>
      </button>
      <div className="flex items-center gap-3">
        <button
          onClick={onRedo}
          disabled={isLoading}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50">
          <RotateCcw size={16} strokeWidth={1.5} />
          <span>Redo It</span>
        </button>
        <button
          onClick={onProceed}
          disabled={isLoading}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-neutral-900 bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800">
          <span>{isLoading ? "Saving..." : "Proceed"}</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
