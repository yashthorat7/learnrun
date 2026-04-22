"use client";
import React, { useEffect } from "react";
import { ThreeCanvas, QuestionBar, TutorialDialog, ProgressHUD } from "@/components/game";
import { useGameSession } from "./use-game-session";

export default function GamePage() {
  const {
    id,
    router,
    roadBlocks,
    activeQuestion,
    upcomingJunction,
    dialogOpen,
    setDialogOpen,
    mcqReady,
    tutorialReady,
    lessonTutorial,
    flash,
    bookCompleted,
    mcqRemaining,
    mcqTotal,
    currSubtopicTitle,
    currTopicTitle,
    handleBlock,
    handleHeading,
    handleSpawn,
    notebook,
  } = useGameSession();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push(`/workspace/${id}`);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [router, id]);

  if (!notebook) return null;

  return (
    <div className="group relative h-screen w-full overflow-hidden bg-neutral-900">
      <div
        className={`pointer-events-none absolute inset-0 z-[100] ${flash ? "animate-flash-pulse" : "opacity-0"} ${flash === "correct" ? "bg-green-500/20" : "bg-red-500/20"}`}
      />
      <ProgressHUD notebookId={id} mcqRemaining={mcqRemaining} mcqTotal={mcqTotal} />
      <ThreeCanvas
        roadBlocks={roadBlocks}
        onBlockChange={handleBlock}
        onHeadingChange={handleHeading}
        spawnRoadSegment={handleSpawn}
        isPaused={dialogOpen}
      />
      <QuestionBar question={activeQuestion} junctionPos={upcomingJunction} />
      <TutorialDialog
        open={dialogOpen}
        subtopicTitle={currSubtopicTitle || "Completed!"}
        topicTitle={currTopicTitle || "Chapter"}
        isGenerating={!mcqReady || !tutorialReady}
        lessonTutorial={lessonTutorial}
        bookCompleted={bookCompleted}
        onStart={() => setDialogOpen(false)}
        onQuit={() => router.push(`/workspace/${id}`)}
      />
    </div>
  );
}
