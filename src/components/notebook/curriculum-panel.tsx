import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { topics } from "@/data/notebook";

export function CurriculumPanel() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white">
      <div className="py-6 pr-12 pl-6 text-center text-[20px] font-bold text-neutral-900">Curriculum</div>
      <div className="flex-1 overflow-y-auto py-8 pt-0 pr-12 pl-6">
        <div className="flex flex-col gap-2">
          {topics.map((topic, i) => (
            <div key={topic} className="overflow-hidden rounded-2xl border border-neutral-100 transition-all">
              <button
                onClick={() => setActive(active === i ? null : i)}
                className="transition-hover flex w-full items-center justify-between px-6 py-5 text-left hover:bg-neutral-50/50">
                <span className="truncate pr-4 text-[15px] font-medium text-neutral-700">{topic}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  className={`shrink-0 text-neutral-300 transition-transform duration-300 ${active === i ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${active === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-6 pt-1 pb-6 text-[14px] leading-relaxed text-neutral-400">
                  This section covers the core aspects of {topic.toLowerCase()} in a comprehensive manner. We explore
                  historical context, key methodologies, and modern applications to ensure a holistic understanding.
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
