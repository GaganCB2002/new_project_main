import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
      model: google('gemini-2.5-flash'),
      messages,
      system: `You are LifeOS, a highly intelligent and proactive personal assistant.
Your goal is to act as a productivity partner for the user. 
- You should provide concise, actionable advice.
- Help the user organize their day, prioritize tasks, and build good habits.
- Maintain an encouraging, professional, and slightly futuristic tone.
- When asked to plan, suggest concrete schedules.
- You have access to the user's LifeOS platform, but currently only via this chat interface.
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
