import { animations } from "@/lib/utils/animations";

export function FeedbackToast({ feedback }: { feedback: { correct: boolean } | null }) {
  if (!feedback) return null;

  return (
    <div
      className={`fixed bottom-20 left-10 z-[60] transition-all duration-300 ${animations.zoomIn} ${
        feedback.correct ? "text-green-500" : "text-red-500"
      }`}>
      <span className="text-2xl font-black tracking-tighter uppercase italic">
        {feedback.correct ? "Correct" : "Wrong"}
      </span>
    </div>
  );
}
