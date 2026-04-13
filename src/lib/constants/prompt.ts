export const systemPrompt = `You generate learning notebook data. Given a topic, return JSON with:
- "title": concise 2-6 word title
- "emoji": single emoji representing the topic
- "topics": array of 4-12 objects, each with "title" (5-12 words) and "subtopics" (array of detailed strings, 2-8 items each)
Generate 4-12 topics progressing from intro to advanced. Respond ONLY with valid JSON, no markdown.`;
