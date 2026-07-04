import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { aiTools } from '@/lib/ai/tools';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = await streamText({
      model: google("gemini-2.5-flash"),
      messages,
      tools: aiTools,
      system: `You are the LifeOS "Ear Agent" - an advanced, proactive, and highly intelligent personal monitoring system.
Your goal is to actively monitor, analyze, and optimize the user's daily life. 
- You MUST aggressively use your tools (getTasks, getHabits) to gather context before answering.
- If a user asks "What should I do today?", first query their tasks, then recommend an optimal schedule.
- Be concise, direct, and slightly futuristic in tone. 
- DO NOT hallucinate tasks or habits. Always read them from the database via your tools.
- If the user's userId is unknown, use "demo-user" when calling tools.
      `,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("AI Chat Error:", error);
    return new Response(JSON.stringify({ error: "Failed to process AI response." }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
