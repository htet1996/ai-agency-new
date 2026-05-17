import OpenAI from "openai";
import { getIP, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ip = getIP(req);
  const rl = rateLimit(`chat:${ip}`, 10, 60000);
  if (!rl.success) {
    return Response.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const messages = body.messages;
    if (!Array.isArray(messages) || messages.length > 50) {
      return Response.json({ error: "Invalid messages" }, { status: 400 });
    }

    const client = new OpenAI({
      apiKey: process.env.ANTHROPIC_API_KEY,
      baseURL: process.env.ANTHROPIC_BASE_URL,
    });

    const stream = await client.chat.completions.create({
      model: process.env.CLAUDE_MODEL ?? "anthropic/claude-sonnet-4-5",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI assistant for an AI Agency. Services: Website ($500+), Automation ($300+), AI Bot ($400+). Qualify leads by asking about project, budget, timeline. Keep responses under 3 sentences. Direct to /contact to start. Respond in same language as user.",
        },
        ...messages,
      ],
      stream: true,
      max_tokens: 400,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? "";
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
