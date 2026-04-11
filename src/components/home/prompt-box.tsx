import { Paperclip } from "lucide-react";

interface PromptBoxProps {
  onSubmit: () => void;
  isLoading?: boolean;
}

export function PromptBox({ onSubmit, isLoading }: PromptBoxProps) {
  return (
    <div className="mt-10 flex w-full max-w-4xl flex-col gap-4 rounded-4xl border border-neutral-200 bg-white p-4">
      <textarea
        placeholder="What do you want to learn today?"
        rows={3}
        className="w-full resize-none bg-transparent px-2 text-lg outline-none placeholder:text-neutral-400"
      />
      <div className="flex items-center justify-between">
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900">
          <Paperclip size={18} strokeWidth={1.5} />
        </button>
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className={`flex h-10 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-medium transition-colors ${isLoading ? "cursor-not-allowed bg-neutral-100 text-neutral-400" : "bg-neutral-900 text-white hover:bg-neutral-800"}`}>
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </div>
    </div>
  );
}
