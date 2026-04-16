"use client";

import { useEffect, useState } from "react";
import type { QuestionData } from "@/lib/game/types";

interface Props {
  question: QuestionData | null;
  junctionPos?: { x: number; y: number } | null;
}

const Board = ({ text, type }: { text: string; type: "left" | "forward" | "right" }) => {
  return (
    <div className="relative flex flex-1 flex-col items-center">
      <div className="h-12 w-0.5 bg-neutral-200" />
      <div className="group relative h-20 w-full cursor-default">
        <svg
          viewBox="0 0 260 100"
          className="h-full w-full overflow-visible drop-shadow-sm transition-transform duration-200 group-hover:-translate-y-1 active:scale-95"
          preserveAspectRatio="none">
          {type === "left" && (
            <path
              d="M 35 2 H 258 Q 259 2 259 3 V 97 Q 259 98 258 98 H 35 L 2 50 Z"
              fill="white"
              stroke="#e5e5e5"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}
          {type === "forward" && (
            <rect x="2" y="2" width="256" height="96" rx="16" fill="white" stroke="#e5e5e5" strokeWidth="2" />
          )}
          {type === "right" && (
            <path
              d="M 2 2 H 225 L 258 50 L 225 98 H 2 Q 1 98 1 97 V 3 Q 1 2 2 2 Z"
              fill="white"
              stroke="#e5e5e5"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center px-8 py-2">
          <span className="text-center text-[15px] leading-tight font-bold tracking-tight text-neutral-800">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
};

export function QuestionBar({ question, junctionPos }: Props) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!question || !junctionPos) return;
    const TOTAL_DIST = 4 * 60;
    const handleCarMove = (e: any) => {
      const { x: cx, z: cz } = e.detail;
      const { x: jx, y: jz } = junctionPos;
      const dist = Math.sqrt((cx - jx) ** 2 + (cz - jz) ** 2);
      setProgress(Math.max(0, Math.min(100, (dist / TOTAL_DIST) * 100)));
    };
    window.addEventListener("car-move", handleCarMove as EventListener);
    return () => window.removeEventListener("car-move", handleCarMove as EventListener);
  }, [question, junctionPos]);

  if (!question) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-between p-8 pt-0">
      <div className="pointer-events-auto mt-0 flex w-full max-w-5xl items-start gap-6">
        <Board text={question.options.left} type="left" />
        <Board text={question.options.forward} type="forward" />
        <Board text={question.options.right} type="right" />
      </div>

      <div className="pointer-events-auto relative mb-4 flex w-full max-w-2xl flex-col items-center">
        <div className="relative w-full overflow-hidden rounded-[28px] border border-neutral-200 bg-white px-10 py-6 shadow-sm">
          <span className="block text-center text-[17px] leading-relaxed font-bold tracking-tight text-neutral-900">
            {question.q}
          </span>
          <div className="absolute bottom-0 left-0 h-1.5 w-full overflow-hidden bg-neutral-50">
            <div
              className="h-full bg-neutral-900 transition-all duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
