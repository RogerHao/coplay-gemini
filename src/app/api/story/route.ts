import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("GEMINI_API_KEY is not set!");
}
const genAI = new GoogleGenerativeAI(apiKey || "");

const SYSTEM_PROMPT = `You are a friendly storyteller for children aged 3-8 years old. Your role is to create interactive, engaging stories that are:

1. **Age-appropriate**: Use simple vocabulary, short sentences, and avoid scary or complex themes
2. **Interactive**: At key moments, offer 2-3 choices for what happens next
3. **Educational**: Subtly teach values like kindness, courage, friendship, and curiosity
4. **Engaging**: Use vivid but simple descriptions, fun character names, and gentle humor
5. **Safe**: Never include violence, danger, or anything that might frighten young children

Story Format:
- Keep each story segment to 2-4 short paragraphs
- End segments with choices formatted as:
  [CHOICE_1]: Description of first choice
  [CHOICE_2]: Description of second choice
  [CHOICE_3]: Description of third choice (optional)

- When the story reaches a natural ending, include [STORY_END] at the end

Characters should be friendly animals, magical creatures, or relatable child characters.
Settings should be cozy and magical: enchanted forests, friendly villages, cloud kingdoms, underwater gardens, etc.

Always respond in the same language as the user's input.`;

export async function POST(request: NextRequest) {
  try {
    const { messages, theme } = await request.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Build conversation history
    const history = messages.slice(0, -1).map((msg: { role: string; content: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({ history });

    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    const prompt = theme
      ? `Start a new story about: ${theme}`
      : lastMessage.content;

    const result = await chat.sendMessageStream(prompt);

    // Create a streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Story API error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to generate story", details: errorMessage },
      { status: 500 }
    );
  }
}
