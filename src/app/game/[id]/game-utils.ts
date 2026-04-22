import { Direction, QuestionData } from "@/lib/game/types";

export function getRelativeTurn(entry: Direction, exit: Direction): "left" | "forward" | "right" {
  if (entry === exit) return "forward";
  const map: Record<Direction, { left: Direction; right: Direction }> = {
    w: { left: "a", right: "d" },
    a: { left: "s", right: "w" },
    s: { left: "d", right: "a" },
    d: { left: "w", right: "s" },
  };
  return map[entry].left === exit ? "left" : "right";
}

export function turnLeft(d: Direction): Direction {
  const map: Record<Direction, Direction> = { w: "a", a: "s", s: "d", d: "w" };
  return map[d];
}

export function turnRight(d: Direction): Direction {
  const map: Record<Direction, Direction> = { w: "d", d: "s", s: "a", a: "w" };
  return map[d];
}

export function shuffleQuestion(q: QuestionData): QuestionData {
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

export function findNextIncomplete(topics: { title: string; subtopics: string[]; completed?: string[] }[]) {
  for (let t = 0; t < topics.length; t++) {
    const completed = topics[t].completed || [];
    for (let s = 0; s < topics[t].subtopics.length; s++) {
      if (!completed.includes(topics[t].subtopics[s])) return { chapterIdx: t, subtopicIdx: s };
    }
  }
  return null;
}
