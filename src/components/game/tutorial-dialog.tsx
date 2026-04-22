import { Modal } from "@/components/ui/modal";
import ReactMarkdown from "react-markdown";
import { Loader2, Check, Trophy } from "lucide-react";

interface TutorialDialogProps {
  open: boolean;
  subtopicTitle: string;
  topicTitle: string;
  isGenerating: boolean;
  lessonTutorial: string | null;
  bookCompleted: boolean;
  onStart: () => void;
  onQuit: () => void;
}

export function TutorialDialog({
  open,
  subtopicTitle,
  topicTitle,
  isGenerating,
  lessonTutorial,
  bookCompleted,
  onStart,
  onQuit,
}: TutorialDialogProps) {
  return (
    <Modal open={open} onClose={() => {}}>
      <div className="flex w-[calc(100vw-2rem)] flex-col overflow-hidden sm:w-[440px]">
        {bookCompleted ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-neutral-100 bg-neutral-50">
              <Trophy size={32} className="text-neutral-300" />
            </div>
            <div className="space-y-1">
              <h2 className="text-[17px] font-bold text-neutral-900">Course Completed</h2>
              <p className="text-[13px] text-neutral-400">You&apos;ve mastered all topics in this notebook.</p>
            </div>
            <button
              className="h-11 w-full rounded-2xl border border-neutral-200 text-sm font-bold text-neutral-900 transition-all hover:bg-neutral-50 active:scale-[0.98]"
              onClick={onQuit}>
              Finish
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4 space-y-1 px-2">
              <div className="text-[11px] font-bold text-neutral-300">{topicTitle}</div>
              <h2 className="text-[17px] font-bold text-neutral-900">{subtopicTitle}</h2>
            </div>

            {isGenerating ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 py-12">
                <Loader2 size={24} className="animate-spin text-neutral-200" />
                <div className="text-[11px] font-bold text-neutral-300">Preparing Lesson</div>
              </div>
            ) : (
              <div className="flex max-h-[400px] min-h-0 flex-1 flex-col overflow-y-auto px-2">
                <div className="prose prose-neutral prose-sm max-w-none text-[14px] leading-relaxed text-neutral-600">
                  <ReactMarkdown>{lessonTutorial}</ReactMarkdown>
                </div>
              </div>
            )}

            <div className="flex shrink-0 gap-2 border-t border-neutral-50 pt-2">
              <button
                className="h-10 rounded-2xl border border-neutral-200 px-6 text-[13px] font-bold text-neutral-500 transition-all hover:bg-neutral-50 active:scale-[0.98]"
                onClick={onQuit}>
                Quit
              </button>
              <button
                className="h-10 flex-1 rounded-2xl bg-neutral-900 text-[13px] font-bold text-white transition-all hover:bg-neutral-800 active:scale-[0.98] disabled:opacity-20"
                onClick={onStart}
                disabled={isGenerating}>
                {isGenerating ? "Setting up..." : "Continue"}
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
