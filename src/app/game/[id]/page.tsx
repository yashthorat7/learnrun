"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useNotebooks } from "@/providers/store-provider";
import { ThreeCanvas, QuestionBar, FeedbackToast, TutorialDialog, ProgressHUD } from "@/components/game";
import type { Direction, WorldGrid, QuestionData } from "@/lib/game/types";
import { spawnRoadSegment as spawnSegment, cullDistantBlocks } from "@/lib/game/world";
import { FEEDBACK_DURATION_MS, GRID_SIZE, DIR_MAP } from "@/lib/game/constants";
import { generateMCQAction, generateTutorialAction } from "./actions";

function getRelativeTurn(entry: Direction, exit: Direction): "left" | "forward" | "right" {
  if (entry === exit) return "forward";
  const map: Record<Direction, { left: Direction; right: Direction }> = {
    w: { left: "a", right: "d" },
    a: { left: "s", right: "w" },
    s: { left: "d", right: "a" },
    d: { left: "w", right: "s" },
  };
  if (map[entry].left === exit) return "left";
  return "right";
}
function turnLeft(d: Direction): Direction {
  const map: Record<Direction, Direction> = { w: "a", a: "s", s: "d", d: "w" };
  return map[d];
}
function turnRight(d: Direction): Direction {
  const map: Record<Direction, Direction> = { w: "d", d: "s", s: "a", a: "w" };
  return map[d];
}
function shuffleQuestion(q: QuestionData): QuestionData {
  const directions: Array<keyof QuestionData["options"]> = ["left", "forward", "right"];
  const correctText = q.options[q.correctTurn];
  const texts = directions.map((d) => q.options[d]);
  for (let i = texts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [texts[i], texts[j]] = [texts[j], texts[i]];
  }
  const newOptions = { left: texts[0], forward: texts[1], right: texts[2] };
  const newCorrectTurn = directions.find((d) => newOptions[d] === correctText)! as "left" | "forward" | "right";
  return { ...q, options: newOptions, correctTurn: newCorrectTurn };
}

function findNextIncomplete(topics: { title: string; subtopics: string[]; completed?: string[] }[]) {
  for (let t = 0; t < topics.length; t++) {
    const completed = topics[t].completed || [];
    for (let s = 0; s < topics[t].subtopics.length; s++) {
      if (!completed.includes(topics[t].subtopics[s])) return { chapterIdx: t, subtopicIdx: s };
    }
  }
  return null;
}

export default function GamePage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const searchParams = useSearchParams();
  const chParam = searchParams.get("ch");
  const { notebooks, updateNotebook } = useNotebooks();
  const notebook = notebooks.find((n) => n.id === id);

  const [roadBlocks, setRoadBlocks] = useState<WorldGrid>({});
  const [playerPos, setPlayerPos] = useState({ x: 0, y: 0 });
  const [heading, setHeading] = useState<Direction>("w");
  const [chapterIdx, setChapterIdx] = useState(0);
  const [subtopicIdx, setSubtopicIdx] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(true);
  const questionsPoolRef = useRef<QuestionData[]>([]);
  const mcqTotalRef = useRef(12);
  const [activeQuestion, setActiveQuestion] = useState<QuestionData | null>(null);
  const [upcomingJunction, setUpcomingJunction] = useState<{ x: number; y: number } | null>(null);
  const [mcqReady, setMcqReady] = useState(false);
  const [tutorialReady, setTutorialReady] = useState(false);
  const [lessonTutorial, setLessonTutorial] = useState<string | null>("");
  const [inJunction, setInJunction] = useState<{ x: number; y: number } | null>(null);
  const [entryHeading, setEntryHeading] = useState<Direction>("w");
  const [visitedStar, setVisitedStar] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [flash, setFlash] = useState<"correct" | "wrong" | null>(null);
  const [targetZones, setTargetZones] = useState<{ left: string; forward: string; right: string } | null>(null);
  const [subtopicJustCompleted, setSubtopicJustCompleted] = useState(false);
  const [topicJustCompleted, setTopicJustCompleted] = useState(false);
  const [bookCompleted, setBookCompleted] = useState(false);
  const [mcqRemaining, setMcqRemaining] = useState(0);

  const hasInit = useRef(false);
  const questionsInitialized = useRef(false);

  useEffect(() => {
    if (!notebook || hasInit.current) return;
    hasInit.current = true;

    if (chParam !== null) {
      const chIdx = parseInt(chParam, 10);
      if (!isNaN(chIdx) && chIdx >= 0 && chIdx < notebook.topics.length) {
        setChapterIdx(chIdx);
        const chapter = notebook.topics[chIdx];
        const completed = chapter.completed || [];
        let startSubIdx = 0;
        for (let s = 0; s < chapter.subtopics.length; s++) {
          if (!completed.includes(chapter.subtopics[s])) {
            startSubIdx = s;
            break;
          }
        }
        setSubtopicIdx(startSubIdx);
        return;
      }
    }

    const next = findNextIncomplete(notebook.topics);
    if (next) {
      setChapterIdx(next.chapterIdx);
      setSubtopicIdx(next.subtopicIdx);
    } else {
      setBookCompleted(true);
    }
  }, [notebook, chParam]);

  const currChapter = notebook?.topics[chapterIdx];
  const currSubtopicTitle = currChapter?.subtopics[subtopicIdx] || "";
  const currTopicTitle = currChapter?.title || "";

  const generateContent = useCallback(async (topicTitle: string, subtopicTitle: string) => {
    setMcqReady(false);
    setTutorialReady(false);
    setLessonTutorial(null);
    questionsPoolRef.current = [];
    questionsInitialized.current = false;

    const [mcqs, tutorial] = await Promise.all([
      generateMCQAction(topicTitle, subtopicTitle),
      generateTutorialAction(topicTitle, subtopicTitle),
    ]);

    questionsPoolRef.current = mcqs;
    mcqTotalRef.current = mcqs.length;
    setMcqRemaining(mcqs.length);
    setMcqReady(true);
    questionsInitialized.current = true;

    setLessonTutorial(tutorial);
    setTutorialReady(true);
  }, []);

  useEffect(() => {
    if (!currTopicTitle || !currSubtopicTitle || bookCompleted) return;
    generateContent(currTopicTitle, currSubtopicTitle);
  }, [chapterIdx, subtopicIdx, currTopicTitle, currSubtopicTitle, bookCompleted, generateContent]);

  const handleSpawn = useCallback((sx: number, sy: number, dir: Direction) => {
    const isCheckpoint = questionsInitialized.current && questionsPoolRef.current.length === 0;
    setRoadBlocks((prev: WorldGrid) => spawnSegment(prev, sx, sy, dir, isCheckpoint));
  }, []);

  const handleBlock = useCallback((bx: number, by: number) => {
    setPlayerPos({ x: bx, y: by });
  }, []);

  const handleHeading = useCallback((h: Direction) => {
    setHeading(h);
  }, []);

  useEffect(() => {
    setRoadBlocks((prev: WorldGrid) => cullDistantBlocks(prev, playerPos.x, playerPos.y, heading));
  }, [playerPos, heading]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push(`/workspace/${id}`);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [router, id]);

  useEffect(() => {
    if (dialogOpen) return;
    const blockKey = `${playerPos.x},${playerPos.y}`;
    const currentBlock = roadBlocks[blockKey];
    if (!currentBlock) return;

    if (currentBlock.type === "plus" && !inJunction) {
      setInJunction({ x: playerPos.x, y: playerPos.y });
    }

    if (activeQuestion && targetZones) {
      let resolvedTurn: "left" | "forward" | "right" | null = null;
      if (blockKey === targetZones.left) resolvedTurn = "left";
      else if (blockKey === targetZones.forward) resolvedTurn = "forward";
      else if (blockKey === targetZones.right) resolvedTurn = "right";
      if (resolvedTurn) {
        const isCorrect = resolvedTurn === activeQuestion.correctTurn;
        setFeedback({ correct: isCorrect });
        setFlash(isCorrect ? "correct" : "wrong");
        setTimeout(() => setFlash(null), 1000);
        setTimeout(() => setFeedback(null), FEEDBACK_DURATION_MS);
        if (isCorrect) {
          questionsPoolRef.current = questionsPoolRef.current.filter((q) => q.id !== activeQuestion.id);
        } else {
          const q = questionsPoolRef.current.find((item) => item.id === activeQuestion.id);
          if (q) {
            questionsPoolRef.current = questionsPoolRef.current.filter((i) => i.id !== q.id);
            questionsPoolRef.current.push(q);
          }
        }
        setMcqRemaining(questionsPoolRef.current.length);
        setActiveQuestion(null);
        setUpcomingJunction(null);
        setTargetZones(null);
        setInJunction(null);
      }
    } else if (currentBlock.type === "star" && visitedStar !== blockKey) {
      setVisitedStar(blockKey);
      setInJunction(null);
      setActiveQuestion(null);
      setUpcomingJunction(null);
      setTargetZones(null);

      if (notebook && currChapter && currSubtopicTitle) {
        const updatedTopics = notebook.topics.map((t, i) => {
          if (i !== chapterIdx) return t;
          const completed = [...(t.completed || [])];
          if (!completed.includes(currSubtopicTitle)) completed.push(currSubtopicTitle);
          return { ...t, completed };
        });
        updateNotebook(notebook.id, { topics: updatedTopics });

        supabase.auth.getSession().then(({ data: { session } }) => {
          if (session) {
            fetch("/api/profile", {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
              body: JSON.stringify({ action: "finish_game" }),
            });
          }
        });
      }

      setSubtopicJustCompleted(true);

      const isLastSubtopicInTopic = subtopicIdx + 1 >= (currChapter?.subtopics.length || 0);
      if (isLastSubtopicInTopic) {
        setTopicJustCompleted(true);
        const nextTopicIdx = chapterIdx + 1;
        if (nextTopicIdx >= (notebook?.topics.length || 0)) {
          setBookCompleted(true);
        } else {
          setChapterIdx(nextTopicIdx);
          setSubtopicIdx(0);
        }
      } else {
        setTopicJustCompleted(false);
        setSubtopicIdx(subtopicIdx + 1);
      }

      setDialogOpen(true);
    }

    if (currentBlock.type === "arrow" && !inJunction && !activeQuestion && questionsPoolRef.current.length > 0) {
      const { dx, dy } = DIR_MAP[heading] || { dx: 0, dy: 0 };
      const peekX = playerPos.x + dx * 4;
      const peekY = playerPos.y + dy * 4;
      if (roadBlocks[`${peekX},${peekY}`]?.type === "plus") {
        setActiveQuestion(shuffleQuestion(questionsPoolRef.current[0]));
        setUpcomingJunction({ x: peekX, y: peekY });
        setEntryHeading(heading);
        const leftD = turnLeft(heading);
        const rightD = turnRight(heading);
        setTargetZones({
          forward: `${peekX + DIR_MAP[heading].dx},${peekY + DIR_MAP[heading].dy}`,
          left: `${peekX + DIR_MAP[leftD].dx},${peekY + DIR_MAP[leftD].dy}`,
          right: `${peekX + DIR_MAP[rightD].dx},${peekY + DIR_MAP[rightD].dy}`,
        });
      }
    }
  }, [
    playerPos,
    heading,
    roadBlocks,
    dialogOpen,
    inJunction,
    activeQuestion,
    entryHeading,
    subtopicIdx,
    currChapter,
    visitedStar,
    chapterIdx,
    notebook,
    currSubtopicTitle,
    updateNotebook,
    id,
  ]);

  useEffect(() => {
    setRoadBlocks({ "0,0": { dir: "w", type: "arrow" } });
    handleSpawn(0, 0, "w");
  }, [handleSpawn]);

  if (!notebook) return null;

  const totalSubtopics = currChapter?.subtopics.length || 0;
  const totalTopics = notebook.topics.length;

  return (
    <div className="group relative h-screen w-full overflow-hidden bg-neutral-900">
      <div
        className={`pointer-events-none absolute inset-0 z-[100] ${flash ? "animate-flash-pulse" : "opacity-0"} ${
          flash === "correct" ? "bg-green-500/20" : flash === "wrong" ? "bg-red-500/20" : ""
        }`}
      />
      <ProgressHUD notebookId={id} mcqRemaining={mcqRemaining} mcqTotal={mcqTotalRef.current} />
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
        onStart={() => {
          setDialogOpen(false);
          setSubtopicJustCompleted(false);
          setTopicJustCompleted(false);
        }}
        onQuit={() => router.push(`/workspace/${id}`)}
      />
    </div>
  );
}
