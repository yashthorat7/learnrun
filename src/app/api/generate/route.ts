import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { systemPrompt } from "@/data/prompt";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: systemPrompt,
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
