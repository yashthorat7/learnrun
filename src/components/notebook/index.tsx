import { BinderRings } from "./binder-rings";
import { CurriculumPanel } from "./curriculum-panel";
import { GamePanel } from "./game-panel";

export function Notebook() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 relative w-full max-w-5xl duration-700">
      <div className="relative overflow-hidden rounded-4xl border border-neutral-200 bg-white p-2 sm:p-3">
        <BinderRings />
        <div className="flex h-[700px] flex-col gap-2 sm:flex-row sm:gap-3">
          <CurriculumPanel />
          <GamePanel />
        </div>
      </div>
    </div>
  );
}
