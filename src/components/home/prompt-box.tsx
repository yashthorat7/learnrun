import { useState } from "react";
import { Paperclip, Globe, Lock } from "lucide-react";
import { Tooltip } from "@/components/tooltip";
import { useAuth } from "@/lib/auth";

interface PromptBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (prompt: string, isPublic: boolean) => void;
  isLoading?: boolean;
}

export function PromptBox({ value, onChange, onSubmit, isLoading }: PromptBoxProps) {
  const [isPublic, setIsPublic] = useState(true);
  const { isLoggedIn, openAuth } = useAuth();

  const handleSubmit = () => {
    if (!isLoggedIn) {
      if (value.trim()) {
        onSubmit(value.trim(), isPublic);
      } else {
        openAuth();
      }
      return;
    }
    if (!value.trim()) return;
    onSubmit(value.trim(), isPublic);
  };

  const isDisabled = isLoading || !value.trim();

  return (
    <div className="mt-10 flex w-full max-w-4xl flex-col gap-4 rounded-4xl border border-neutral-200 bg-white p-4">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="What do you want to learn today?"
        rows={3}
        className="w-full resize-none bg-transparent px-2 text-lg outline-none placeholder:text-neutral-400"
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-neutral-400">
          <Tooltip content="Attach File">
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 hover:bg-neutral-100 hover:text-neutral-900">
              <Paperclip size={18} strokeWidth={1.5} />
            </button>
          </Tooltip>
          <Tooltip content={isPublic ? "Public" : "Private"}>
            <button
              onClick={() => setIsPublic(!isPublic)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 transition-colors hover:bg-neutral-100 hover:text-neutral-900">
              {isPublic ? <Globe size={18} strokeWidth={1.5} /> : <Lock size={18} strokeWidth={1.5} />}
            </button>
          </Tooltip>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isDisabled}
          className={`flex h-10 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-medium transition-all ${
            isDisabled
              ? "cursor-not-allowed bg-neutral-100 text-neutral-400"
              : "bg-neutral-900 text-white hover:bg-neutral-800"
          }`}>
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </div>
    </div>
  );
}
