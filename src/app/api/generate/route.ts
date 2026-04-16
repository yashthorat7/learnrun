import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { systemPrompt } from "@/lib/constants/prompt";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 1024,
    });

    const text = completion.choices[0]?.message?.content || "{}";
    return NextResponse.json(JSON.parse(text));
  } catch (error: any) {
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
