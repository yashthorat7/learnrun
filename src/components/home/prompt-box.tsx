"use client";
import { useState, useRef } from "react";
import { Paperclip, Globe, Lock, X } from "lucide-react";
import { Tooltip } from "@/components/ui";
import { animations } from "@/lib/utils/animations";
import { useAuth } from "@/components/auth/provider";
interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (prompt: string, isPublic: boolean) => void;
  isLoading?: boolean;
}
const MAX_FILES = 3;
const ACCEPT = ".txt,.md,.csv,.json,.pdf,.docx,.xlsx,.py,.js,.ts,.html,.css";
export function PromptBox({ value, onChange, onSubmit, isLoading }: Props) {
  const [isPublic, setIsPublic] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [overLimit, setOverLimit] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const overLimitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { isLoggedIn, openAuth } = useAuth();
  const readFiles = (fileList: File[]): Promise<string> =>
    Promise.all(
      fileList.map(
        (f) =>
          new Promise<string>((res) => {
            const reader = new FileReader();
            reader.onload = (e) => res(e.target?.result as string);
            reader.readAsText(f);
          }),
      ),
    ).then((texts) => texts.join("\n\n"));
  const handleSubmit = async () => {
    if (!isLoggedIn) {
      value.trim() ? onSubmit(value.trim(), isPublic) : openAuth();
      return;
    }
    if (!value.trim() && files.length === 0) return;
    let prompt = value.trim();
    if (files.length > 0) {
      const content = await readFiles(files);
      prompt = prompt ? `${prompt}\n\n${content}` : content;
      setFiles([]);
    }
    onSubmit(prompt, isPublic);
  };
  const flashOverLimit = () => {
    setOverLimit(true);
    clearTimeout(overLimitTimer.current);
    overLimitTimer.current = setTimeout(() => setOverLimit(false), 800);
  };
  const addFile = (file: File) => {
    setFiles((prev) => {
      if (prev.some((f) => f.name === file.name)) return prev;
      if (prev.length >= MAX_FILES) {
        flashOverLimit();
        return prev;
      }
      return [...prev, file];
    });
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    Array.from(e.dataTransfer.files).forEach(addFile);
  };
  const borderClass = overLimit ? "border-red-400" : dragOver ? "border-neutral-400" : "border-neutral-200";
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`mt-10 flex w-full max-w-4xl flex-col gap-4 rounded-[28px] border bg-white p-4 transition-colors duration-200 ${borderClass}`}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="What do you want to learn today?"
        rows={3}
        className="w-full resize-none bg-transparent px-2 text-lg outline-none placeholder:text-neutral-400"
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tooltip content="Attach File">
            <button
              onClick={() => fileRef.current?.click()}
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all hover:bg-neutral-50 hover:text-neutral-900 ${animations.scaleOnClick}`}>
              <Paperclip size={18} strokeWidth={1.5} />
            </button>
          </Tooltip>
          <Tooltip content={isPublic ? "Public" : "Private"}>
            <button
              onClick={() => setIsPublic(!isPublic)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all hover:bg-neutral-50 hover:text-neutral-900 ${animations.scaleOnClick}`}>
              {isPublic ? <Globe size={18} strokeWidth={1.5} /> : <Lock size={18} strokeWidth={1.5} />}
            </button>
          </Tooltip>
          {files.map((f) => (
            <div
              key={f.name}
              className="group relative flex h-10 w-32 items-center rounded-full border border-neutral-200 px-3 text-[12px] font-medium text-neutral-500 transition-colors duration-200 hover:border-neutral-300">
              <span className="truncate">{f.name}</span>
              <button
                onClick={() => setFiles((prev) => prev.filter((x) => x !== f))}
                className={`absolute right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-150 group-hover:opacity-100 hover:bg-neutral-100 active:bg-neutral-200 ${animations.scaleOnClick}`}>
                <X size={10} strokeWidth={2} />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          disabled={isLoading || (!value.trim() && files.length === 0)}
          className={`flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium transition-all duration-200 enabled:bg-neutral-900 enabled:text-white enabled:hover:bg-neutral-800 disabled:bg-neutral-100 disabled:text-neutral-400 ${animations.scaleOnClick}`}>
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept={ACCEPT}
        multiple
        onChange={(e) => Array.from(e.target.files || []).forEach(addFile)}
        className="hidden"
      />
    </div>
  );
}
