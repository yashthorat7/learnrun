"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Topic } from "@/lib/types";

interface CurriculumPanelProps {
  topics: Topic[];
}

export function CurriculumPanel({ topics }: CurriculumPanelProps) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <div className="py-4 pr-12 pl-4 text-center text-[20px] font-bold text-neutral-900">Curriculum</div>
      <div className="flex-1 overflow-y-auto pt-0 pr-12 pb-4 pl-4">
        <div className="flex flex-col gap-2">
          {topics.map((topic, i) => (
            <div key={topic.title} className="overflow-hidden rounded-2xl border border-neutral-100 transition-all">
              <button
                onClick={() => setActive(active === i ? null : i)}
                className="flex w-full items-center justify-between px-4 py-4 text-left hover:bg-neutral-50/50">
                <span className="truncate pr-4 text-[15px] font-medium text-neutral-700">{topic.title}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  className={`shrink-0 text-neutral-300 transition-transform duration-300 ${active === i ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${active === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                <ul className="flex flex-col gap-1.5 px-4 pt-1 pb-4">
                  {topic.subtopics.map((sub) => (
                    <li key={sub} className="flex items-center gap-2 text-[14px] text-neutral-400">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-neutral-300" />
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
