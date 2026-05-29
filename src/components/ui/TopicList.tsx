"use client";
import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { Topic } from "@/lib/types";

interface Props {
  topics: Topic[];
  onStartChapter?: (index: number) => void;
  compact?: boolean;
}

export function TopicList({ topics, onStartChapter, compact }: Props) {
  const [active, setActive] = useState<number | null>(compact ? null : 0);

  return (
    <div className="flex flex-col gap-2">
      {topics.map((topic, i) => {
        const done = topic.completed?.length || 0;
        const total = topic.subtopics.length;
        const topicDone = done >= total && total > 0;

        return (
          <div
            key={topic.title}
            className="overflow-hidden rounded-2xl border border-neutral-300 transition-all hover:border-neutral-400">
            <button
              onClick={() => setActive(active === i ? null : i)}
              className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors duration-200 hover:bg-neutral-50/50">
              <div className="flex min-w-0 flex-1 items-center gap-3 pr-4">
                <div
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${topicDone ? "border-neutral-500 bg-neutral-100" : "border-neutral-300"}`}>
                  {topicDone && <Check size={10} className="text-neutral-700" />}
                </div>
                <span
                  className={`truncate text-[15px] font-bold ${topicDone ? "text-neutral-500 line-through" : "text-neutral-700"}`}>
                  {topic.title}
                </span>
              </div>
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                className={`shrink-0 text-neutral-500 transition-transform duration-200 ${active === i ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ${active === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
              <ul className="ml-7 flex flex-col gap-1.5 px-4 pt-1 pb-4">
                {topic.subtopics.map((sub) => {
                  const isDone = topic.completed?.includes(sub);
                  return (
                    <li key={sub} className="flex items-center gap-3 text-[14px]">
                      <div
                        className={`h-3 w-3 shrink-0 rounded-sm border ${isDone ? "border-neutral-400 bg-neutral-100" : "border-neutral-300"}`}>
                        {isDone && <Check size={8} className="text-neutral-500" />}
                      </div>
                      <span className={`truncate ${isDone ? "text-neutral-500 line-through" : "text-neutral-600"}`}>
                        {sub}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {!topicDone && onStartChapter && (
                <div className="px-4 pb-4">
                  <button
                    onClick={() => onStartChapter(i)}
                    className="w-full rounded-xl border border-neutral-300 py-2.5 text-[14px] font-bold text-neutral-700 transition-all hover:border-neutral-900 hover:bg-neutral-900 hover:text-white">
                    Start Chapter
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
