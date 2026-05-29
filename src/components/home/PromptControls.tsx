import React, { MutableRefObject } from "react";
import { Paperclip, Globe, Lock, X } from "lucide-react";
import { Tooltip } from "@/components/ui";
import { animations } from "@/lib/utils/animations";

interface Props {
  isLoading: boolean;
  isAnimating: boolean;
  isPublic: boolean;
  setIsPublic: (p: boolean) => void;
  files: File[];
  removeFile: (f: File) => void;
  fileRef: MutableRefObject<HTMLInputElement | null>;
  canSubmit: boolean;
  onSubmit: () => void;
}

export function PromptControls({
  isLoading,
  isAnimating,
  isPublic,
  setIsPublic,
  files,
  removeFile,
  fileRef,
  canSubmit,
  onSubmit,
}: Props) {
  return (
    <div className="mt-auto flex items-center justify-between pt-2">
      <div className="flex items-center gap-2">
        <Tooltip content="Attach File">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={isLoading || isAnimating}
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all hover:bg-neutral-50 hover:text-neutral-900 disabled:opacity-50 ${animations.scaleOnClick}`}>
            <Paperclip size={18} strokeWidth={1.5} />
          </button>
        </Tooltip>
        <Tooltip content={isPublic ? "Public" : "Private"}>
          <button
            type="button"
            onClick={() => setIsPublic(!isPublic)}
            disabled={isLoading || isAnimating}
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all hover:bg-neutral-50 hover:text-neutral-900 disabled:opacity-50 ${animations.scaleOnClick}`}>
            {isPublic ? <Globe size={18} strokeWidth={1.5} /> : <Lock size={18} strokeWidth={1.5} />}
          </button>
        </Tooltip>
        {files.map((f) => (
          <div
            key={f.name}
            className="group relative flex h-10 w-32 items-center rounded-full border border-neutral-200 bg-white px-3 text-[12px] font-medium text-neutral-700 transition-colors duration-200 hover:border-neutral-300">
            <span className="truncate">{f.name}</span>
            <button
              type="button"
              onClick={() => removeFile(f)}
              disabled={isLoading || isAnimating}
              className={`bg-opacity-90 absolute right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-150 group-hover:opacity-100 hover:bg-neutral-100 active:bg-neutral-200 disabled:opacity-50 ${animations.scaleOnClick}`}>
              <X size={10} strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onSubmit}
        disabled={isLoading || isAnimating || !canSubmit}
        className={`flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium transition-all duration-200 enabled:bg-neutral-900 enabled:text-white enabled:hover:bg-neutral-800 disabled:bg-neutral-100 disabled:text-neutral-600 ${animations.scaleOnClick}`}>
        {isLoading ? "Generating..." : "Generate"}
      </button>
    </div>
  );
}
