import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You generate learning notebook data. Given a topic, return JSON with:
- "title": concise 2-4 word title
- "emoji": single emoji that best represents the topic
- "topics": array of exactly 6 objects, each with "title" (3-6 words) and "subtopics" (array of 3 short strings)
Progress from intro to advanced. Respond ONLY with valid JSON, no markdown fences.`,
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  const text = completion.choices[0]?.message?.content || "";
  const data = JSON.parse(text);
  return NextResponse.json(data);
}
