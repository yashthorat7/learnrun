import { useState, useRef, useCallback, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useNotebooks } from "@/providers/store-provider";
import type { Direction, WorldGrid, QuestionData } from "@/lib/game/types";
import { spawnRoadSegment as spawnSegment, cullDistantBlocks } from "@/lib/game/world";
import { DIR_MAP } from "@/lib/game/constants";
import { generateMCQAction, generateTutorialAction } from "./actions";
import { findNextIncomplete, shuffleQuestion, turnLeft, turnRight } from "./game-utils";

export function useGameSession() {
  const { id } = useParams() as { id: string },
    router = useRouter(),
    chParam = useSearchParams().get("ch");
  const { notebooks, updateNotebook } = useNotebooks(),
    notebook = notebooks.find((n) => n.id === id);
  const [roadBlocks, setRoadBlocks] = useState<WorldGrid>({}),
    [playerPos, setPlayerPos] = useState({ x: 0, y: 0 }),
    [heading, setHeading] = useState<Direction>("w");
  const [chapterIdx, setChapterIdx] = useState(0),
    [subtopicIdx, setSubtopicIdx] = useState(0),
    [dialogOpen, setDialogOpen] = useState(true);
  const questionsPoolRef = useRef<QuestionData[]>([]),
    mcqTotalRef = useRef(12),
    [activeQuestion, setActiveQuestion] = useState<QuestionData | null>(null);
  const [upcomingJunction, setUpcomingJunction] = useState<{ x: number; y: number } | null>(null),
    [mcqReady, setMcqReady] = useState(false),
    [tutorialReady, setTutorialReady] = useState(false);
  const [lessonTutorial, setLessonTutorial] = useState<string | null>(""),
    [inJunction, setInJunction] = useState<{ x: number; y: number } | null>(null);
  const [visitedStar, setVisitedStar] = useState<string | null>(null),
    [flash, setFlash] = useState<"correct" | "wrong" | null>(null);
  const [targetZones, setTargetZones] = useState<{ left: string; forward: string; right: string } | null>(null),
    [bookCompleted, setBookCompleted] = useState(false),
    [mcqRemaining, setMcqRemaining] = useState(0);
  const hasInit = useRef(false),
    questionsInitialized = useRef(false);

  useEffect(() => {
    if (!notebook || hasInit.current) return;
    hasInit.current = true;
    if (chParam !== null) {
      const chIdx = parseInt(chParam, 10);
      if (!isNaN(chIdx) && chIdx >= 0 && chIdx < notebook.topics.length) {
        setChapterIdx(chIdx);
        const chapter = notebook.topics[chIdx],
          completed = chapter.completed || [];
        let startSubIdx = 0;
        for (let s = 0; s < chapter.subtopics.length; s++)
          if (!completed.includes(chapter.subtopics[s])) {
            startSubIdx = s;
            break;
          }
        setSubtopicIdx(startSubIdx);
        return;
      }
    }
    const next = findNextIncomplete(notebook.topics);
    if (next) {
      setChapterIdx(next.chapterIdx);
      setSubtopicIdx(next.subtopicIdx);
    } else setBookCompleted(true);
  }, [notebook, chParam]);

  const currChapter = notebook?.topics[chapterIdx],
    currSubtopicTitle = currChapter?.subtopics[subtopicIdx] || "",
    currTopicTitle = currChapter?.title || "";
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

  const lastGeneratedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!currTopicTitle || !currSubtopicTitle || bookCompleted) return;
    const key = `${currTopicTitle}:${currSubtopicTitle}`;
    if (lastGeneratedRef.current === key) return;
    lastGeneratedRef.current = key;
    generateContent(currTopicTitle, currSubtopicTitle);
  }, [chapterIdx, subtopicIdx, currTopicTitle, currSubtopicTitle, bookCompleted, generateContent]);

  const handleSpawn = useCallback((sx: number, sy: number, dir: Direction) => {
    const isCheckpoint = questionsInitialized.current && questionsPoolRef.current.length === 0;
    setRoadBlocks((prev: WorldGrid) => spawnSegment(prev, sx, sy, dir, isCheckpoint));
  }, []);
  const handleBlock = useCallback((bx: number, by: number) => setPlayerPos({ x: bx, y: by }), []);
  const handleHeading = useCallback((h: Direction) => setHeading(h), []);
  useEffect(() => {
    setRoadBlocks((prev: WorldGrid) => cullDistantBlocks(prev, playerPos.x, playerPos.y, heading));
  }, [playerPos, heading]);

  useEffect(() => {
    if (dialogOpen) return;
    const blockKey = `${playerPos.x},${playerPos.y}`,
      currentBlock = roadBlocks[blockKey];
    if (!currentBlock) return;
    if (currentBlock.type === "plus" && !inJunction) setInJunction({ x: playerPos.x, y: playerPos.y });
    if (activeQuestion && targetZones) {
      let turn: "left" | "forward" | "right" | null = null;
      if (blockKey === targetZones.left) turn = "left";
      else if (blockKey === targetZones.forward) turn = "forward";
      else if (blockKey === targetZones.right) turn = "right";
      if (turn) {
        const correct = turn === activeQuestion.correctTurn;
        setFlash(correct ? "correct" : "wrong");
        setTimeout(() => setFlash(null), 1000);
        if (correct) questionsPoolRef.current = questionsPoolRef.current.filter((q) => q.id !== activeQuestion.id);
        else {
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
          if (session)
            fetch("/api/profile", {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
              body: JSON.stringify({ action: "finish_game" }),
            });
        });
      }
      const isLast = subtopicIdx + 1 >= (currChapter?.subtopics.length || 0);
      if (isLast) {
        const nextT = chapterIdx + 1;
        if (nextT >= (notebook?.topics.length || 0)) setBookCompleted(true);
        else {
          setChapterIdx(nextT);
          setSubtopicIdx(0);
        }
      } else setSubtopicIdx(subtopicIdx + 1);
      setDialogOpen(true);
    }
    if (currentBlock.type === "arrow" && !inJunction && !activeQuestion && questionsPoolRef.current.length > 0) {
      const { dx, dy } = DIR_MAP[heading] || { dx: 0, dy: 0 },
        px = playerPos.x + dx * 4,
        py = playerPos.y + dy * 4;
      if (roadBlocks[`${px},${py}`]?.type === "plus") {
        setActiveQuestion(shuffleQuestion(questionsPoolRef.current[0]));
        setUpcomingJunction({ x: px, y: py });
        const leftD = turnLeft(heading),
          rightD = turnRight(heading);
        setTargetZones({
          forward: `${px + DIR_MAP[heading].dx},${py + DIR_MAP[heading].dy}`,
          left: `${px + DIR_MAP[leftD].dx},${py + DIR_MAP[leftD].dy}`,
          right: `${px + DIR_MAP[rightD].dx},${py + DIR_MAP[rightD].dy}`,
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
    subtopicIdx,
    currChapter,
    visitedStar,
    chapterIdx,
    notebook,
    currSubtopicTitle,
    updateNotebook,
    targetZones,
  ]);

  useEffect(() => {
    setRoadBlocks({ "0,0": { dir: "w", type: "arrow" } });
    handleSpawn(0, 0, "w");
  }, [handleSpawn]);
  return {
    id,
    router,
    roadBlocks,
    playerPos,
    heading,
    chapterIdx,
    subtopicIdx,
    dialogOpen,
    setDialogOpen,
    activeQuestion,
    upcomingJunction,
    mcqReady,
    tutorialReady,
    lessonTutorial,
    flash,
    bookCompleted,
    mcqRemaining,
    mcqTotal: mcqTotalRef.current,
    currSubtopicTitle,
    currTopicTitle,
    handleBlock,
    handleHeading,
    handleSpawn,
    notebook,
  };
}
