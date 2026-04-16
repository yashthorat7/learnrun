"use client";
import { useState, useRef, useCallback } from "react";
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

type SubmitState = "idle" | "anticipating" | "smashing";

function useSubmitAnimation(config = { anticipationMs: 150, smashMs: 200 }) {
  const { anticipationMs, smashMs } = config;
  const [state, setState] = useState<SubmitState>("idle");
  const [rippleKey, setRippleKey] = useState(0);

  const trigger = useCallback(
    (onComplete: () => void) => {
      if (state !== "idle") return false;
      setState("anticipating");
      setTimeout(() => {
        setState("smashing");
        setTimeout(() => {
          setRippleKey((prev) => prev + 1);
          onComplete();
          setState("idle");
        }, smashMs);
      }, anticipationMs);
      return true;
    },
    [state, anticipationMs, smashMs],
  );

  return { state, rippleKey, trigger, isAnimating: state !== "idle" };
}

function Shockwave({ triggerKey, center }: { triggerKey: number; center: { x: number; y: number } }) {
  if (triggerKey === 0) return null;
  return (
    <div
      key={triggerKey}
      className="pointer-events-none fixed inset-0 z-0 flex animate-[single-ripple_1s_linear_forwards] items-center justify-center"
      style={{
        WebkitMaskImage: "radial-gradient(circle closest-side, transparent 65%, black 75%, black 85%, transparent 95%)",
        maskImage: "radial-gradient(circle closest-side, transparent 65%, black 75%, black 85%, transparent 95%)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: `${center.x}% ${center.y}%`,
        maskPosition: `${center.x}% ${center.y}%`,
      }}>
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#6792fd] via-[#685cfe] to-[#67cafc] opacity-80"
        style={{
          WebkitMaskImage: "radial-gradient(circle, black 1.5px, transparent 2px)",
          maskImage: "radial-gradient(circle, black 1.5px, transparent 2px)",
          WebkitMaskSize: "14px 14px",
          maskSize: "14px 14px",
        }}
      />
    </div>
  );
}

const getStyles = (isRaised: boolean, state: SubmitState) => {
  let pb = 2;
  let shadow = "0 0px 0px 0px rgba(15, 30, 80, 0)";
  let trans = "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
  if (state === "anticipating") {
    pb = 12;
    shadow = "0 20px 8px 0px rgba(15, 30, 80, 0.10)";
    trans = "all 0.15s ease-out";
  } else if (state === "smashing") {
    pb = 2;
    shadow = "0 0px 0px 0px rgba(15, 30, 80, 0)";
    trans = "all 0.1s cubic-bezier(0.8, 0, 1, 1)";
  } else if (isRaised) {
    pb = 10;
    shadow = "0 12px 6px 0px rgba(15, 30, 80, 0.07)";
  }
  return {
    container: {
      paddingTop: "2px",
      paddingLeft: "2px",
      paddingRight: "2px",
      paddingBottom: `${pb}px`,
      boxShadow: shadow,
      transition: trans,
    },
    overlay: { top: "2px", left: "2px", right: "2px", bottom: `${Math.max(0, pb - 2)}px`, transition: trans },
  };
};

export function PromptBox({ value, onChange, onSubmit, isLoading }: Props) {
  const [isPublic, setIsPublic] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [overLimit, setOverLimit] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const overLimitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { isLoggedIn, openAuth } = useAuth();
  const { state: submitState, rippleKey, trigger, isAnimating } = useSubmitAnimation();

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

  const doSubmit = async () => {
    let prompt = value.trim();
    if (files.length > 0) {
      const content = await readFiles(files);
      prompt = prompt ? `${prompt}\n\n${content}` : content;
      setFiles([]);
    }
    onChange("");
    onSubmit(prompt, isPublic);
  };

  const [ripplePos, setRipplePos] = useState({ x: 50, y: 50 });
  const boxRef = useRef<HTMLDivElement>(null);

  const handleTriggerSubmit = () => {
    if (!isLoggedIn) {
      value.trim() ? onSubmit(value.trim(), isPublic) : openAuth();
      return;
    }
    if (!value.trim() && files.length === 0) return;

    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      setRipplePos({
        x: ((rect.left + rect.width / 2) / window.innerWidth) * 100,
        y: ((rect.top + rect.height / 2) / window.innerHeight) * 100,
      });
    }

    trigger(doSubmit);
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

  const isRaised = (value.trim().length > 0 || files.length > 0) && submitState === "idle" && !isLoading;
  const styles = getStyles(isRaised, submitState);

  return (
    <>
      <style>{`
        @property --gradient-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes single-ripple {
          0% { mask-size: 200px 200px; -webkit-mask-size: 200px 200px; opacity: 1; }
          100% { mask-size: 200vmax 200vmax; -webkit-mask-size: 200vmax 200vmax; opacity: 0; }
        }
        @keyframes spin-gradient {
          to { --gradient-angle: 360deg; }
        }
        .prompt-container-gradient {
          background: conic-gradient(from var(--gradient-angle), #6792fd, #685cfe, #67cafc, #683eff, #678cfd, #6792fd);
          animation: spin-gradient 4s linear infinite;
        }
        .prompt-gradient-overlay {
          mix-blend-mode: overlay;
        }
      `}</style>
      <Shockwave triggerKey={rippleKey} center={ripplePos} />

      <div
        ref={boxRef}
        style={styles.container}
        className={`prompt-container-gradient relative z-10 mt-10 w-full max-w-4xl rounded-[30px]`}>
        <div
          style={styles.overlay}
          className="prompt-gradient-overlay pointer-events-none absolute top-0 right-0 left-0 z-0 rounded-[30px] bg-white opacity-40"
        />

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`relative z-10 flex h-full w-full flex-col gap-4 rounded-[28px] bg-white p-4 transition-all duration-200 ${
            overLimit ? "ring-2 ring-red-400 ring-offset-2" : dragOver ? "ring-2 ring-neutral-400 ring-offset-2" : ""
          }`}>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (!isLoading && !isAnimating) handleTriggerSubmit();
              }
            }}
            disabled={isLoading || isAnimating}
            placeholder="What do you want to learn today?"
            rows={3}
            className="w-full resize-none bg-transparent px-2 text-lg outline-none placeholder:text-neutral-400 disabled:opacity-50"
          />
          <div className="mt-auto flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <Tooltip content="Attach File">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={isLoading || isAnimating}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all hover:bg-neutral-50 hover:text-neutral-900 disabled:opacity-50 ${animations.scaleOnClick}`}>
                  <Paperclip size={18} strokeWidth={1.5} />
                </button>
              </Tooltip>
              <Tooltip content={isPublic ? "Public" : "Private"}>
                <button
                  type="button"
                  onClick={() => setIsPublic(!isPublic)}
                  disabled={isLoading || isAnimating}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all hover:bg-neutral-50 hover:text-neutral-900 disabled:opacity-50 ${animations.scaleOnClick}`}>
                  {isPublic ? <Globe size={18} strokeWidth={1.5} /> : <Lock size={18} strokeWidth={1.5} />}
                </button>
              </Tooltip>
              {files.map((f) => (
                <div
                  key={f.name}
                  className="group relative flex h-10 w-32 items-center rounded-full border border-neutral-200 bg-white px-3 text-[12px] font-medium text-neutral-500 transition-colors duration-200 hover:border-neutral-300">
                  <span className="truncate">{f.name}</span>
                  <button
                    type="button"
                    onClick={() => setFiles((prev) => prev.filter((x) => x !== f))}
                    disabled={isLoading || isAnimating}
                    className={`bg-opacity-90 absolute right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-150 group-hover:opacity-100 hover:bg-neutral-100 active:bg-neutral-200 disabled:opacity-50 ${animations.scaleOnClick}`}>
                    <X size={10} strokeWidth={2} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleTriggerSubmit}
              disabled={isLoading || isAnimating || (!value.trim() && files.length === 0)}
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
      </div>
    </>
  );
}
