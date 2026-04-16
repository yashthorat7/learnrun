"use server";

import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";
import type { QuestionData } from "@/lib/game/types";

const groq = createOpenAI({
  baseURL: "https://api.groq.com/openai/v1",
  apiKey: process.env.GROQ_API_KEY,
});

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export async function generateMCQAction(topicTitle: string, subtopicTitle: string): Promise<QuestionData[]> {
  try {
    const res = await generateText({
      model: groq("llama-3.1-8b-instant"),
      prompt: `You are an exam designer for LearnRun.
Course: ${topicTitle}. Subtopic: ${subtopicTitle}.
TASK: Brainstorm 12 high-quality, educationally distinct multiple-choice questions for this subtopic.
CONSTRAINTS:
- Uniqueness: EVERY question must cover a different, unique aspect. ZERO repetition.
- Variety: Ensure total variety in question types.
- Question text: Strictly NO MORE than 15 words. USE FULL, GRAMMATICALLY COMPLETE SENTENCES.
- Grammar: Use proper casing and punctuation.
- Options: Every option (left, forward, right) MUST be strictly 1-4 words max.
Format the output as a JSON object with:
- "questions": An array of 12 objects, each with:
    - "q": the question text (under 15 words).
    - "correct": the correct answer text.
    - "wrong1": a distinct plausible incorrect answer.
    - "wrong2": another distinct plausible incorrect answer.
Return ONLY valid JSON.`,
      temperature: 0.7,
    });
    const cleaned = res.text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const rawData = JSON.parse(cleaned);
    const rawQs: Array<{ q: string; correct: string; wrong1: string; wrong2: string }> = rawData?.questions || [];
    return rawQs
      .filter((item) => item?.q && item?.correct)
      .map((item, idx) => {
        const turns: Array<"left" | "forward" | "right"> = ["left", "forward", "right"];
        const shuf = shuffleArray(turns);
        return {
          id: `q_${Date.now()}_${idx}`,
          q: item.q,
          options: {
            [shuf[0]]: item.correct,
            [shuf[1]]: item.wrong1,
            [shuf[2]]: item.wrong2,
          } as Record<string, string> as { left: string; forward: string; right: string },
          correctTurn: shuf[0] as "left" | "forward" | "right",
        };
      });
  } catch {
    return [
      {
        id: "fallback_0",
        q: `What is the main concept of ${subtopicTitle.substring(0, 15)}...?`,
        options: { left: "Knowledge", forward: "Data", right: "Speed" },
        correctTurn: "left",
      },
    ];
  }
}

export async function generateTutorialAction(topicTitle: string, subtopicTitle: string): Promise<string> {
  try {
    const res = await generateText({
      model: groq("llama-3.1-8b-instant"),
      prompt: `You are a teaching assistant for LearnRun.
Topic: ${topicTitle} / ${subtopicTitle}.
TASK: Write a concise, knowledge-dense "Study Guide" tutorial (approx 100-150 words).
Provide only critical context and knowledge needed for this subtopic.
STYLE:
- Be extremely concise. Avoid all fluff or intro/outro text.
- Use **bullet points** to pack information efficiently.
- Use **bold text** for key terms.
Return ONLY the Markdown content.`,
      temperature: 0.7,
    });
    return res.text.trim();
  } catch {
    return "**Error loading tutorial.** Please proceed directly to the test.";
  }
}
