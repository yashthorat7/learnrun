"use client";
import React, { useState, useRef } from "react";
import { useAuth } from "@/components/auth/provider";
import { useSubmitAnimation, SubmitState } from "./hooks/use-prompt-animation";
import { useFileHandler } from "./hooks/use-file-handler";
import { Shockwave, PromptStyles } from "./shockwave";
import { PromptControls } from "./prompt-controls";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (prompt: string, isPublic: boolean) => void;
  isLoading?: boolean;
}
const ACCEPT = ".txt,.md,.csv,.json,.pdf,.docx,.xlsx,.py,.js,.ts,.html,.css";

const getStyles = (isRaised: boolean, state: SubmitState) => {
  let pb = 2,
    shadow = "0 0px 0px 0px rgba(15, 30, 80, 0)",
    trans = "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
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
  const [isPublic, setIsPublic] = useState(true),
    [dragOver, setDragOver] = useState(false),
    boxRef = useRef<HTMLDivElement>(null),
    fileRef = useRef<HTMLInputElement>(null);
  const { isLoggedIn, openAuth } = useAuth(),
    [ripplePos, setRipplePos] = useState({ x: 50, y: 50 }),
    { state: submitState, rippleKey, trigger, isAnimating } = useSubmitAnimation();
  const { files, overLimit, addFile, removeFile, clearFiles } = useFileHandler();

  const doSubmit = async () => {
    let prompt = value.trim();
    if (files.length > 0) {
      const texts = await Promise.all(
        files.map(
          (f) =>
            new Promise<string>((res) => {
              const r = new FileReader();
              r.onload = (e) => res(e.target?.result as string);
              r.readAsText(f);
            }),
        ),
      );
      prompt = prompt ? `${prompt}\n\n${texts.join("\n\n")}` : texts.join("\n\n");
      clearFiles();
    }
    onChange("");
    onSubmit(prompt, isPublic);
  };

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

  const styles = getStyles(
    (value.trim().length > 0 || files.length > 0) && submitState === "idle" && !isLoading,
    submitState,
  );

  return (
    <>
      <PromptStyles /> <Shockwave triggerKey={rippleKey} center={ripplePos} />
      <div
        ref={boxRef}
        style={styles.container}
        className="prompt-container-gradient relative z-10 mt-10 w-full max-w-4xl rounded-[30px]">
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
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            Array.from(e.dataTransfer.files).forEach(addFile);
          }}
          className={`relative z-10 flex h-full w-full flex-col gap-4 rounded-[28px] bg-white p-4 transition-all duration-200 ${overLimit ? "ring-2 ring-red-400 ring-offset-2" : dragOver ? "ring-2 ring-neutral-400 ring-offset-2" : ""}`}>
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
          <PromptControls
            isLoading={!!isLoading}
            isAnimating={isAnimating}
            isPublic={isPublic}
            setIsPublic={setIsPublic}
            files={files}
            removeFile={removeFile}
            fileRef={fileRef}
            canSubmit={value.trim().length > 0 || files.length > 0}
            onSubmit={handleTriggerSubmit}
          />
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
