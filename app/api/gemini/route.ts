import { initialmessage } from "@/lib/data";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText, Message } from "ai";

export const GEMINI_MODELS = [
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
] as const;

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

export const runtime = "edge";

const generateId = () => Math.random().toString(36).slice(2, 15);

const buildgoogle = (messages: Message[]): Message[] => [
  {
    id: generateId(),
    role: "user",
    content: initialmessage.content,
  },
  ...messages.map((message) => ({
    id: message.id || generateId(),
    role: message.role,
    content: message.content,
  })),
];

export const POST = async (request: Request) => {
  const { messages } = await request.json();

  for (const modelName of GEMINI_MODELS) {
    try {
      const result = streamText({
        model: google(modelName),
        messages: buildgoogle(messages),
        temperature: 0.7,
      });
      console.log(`Result with model ${modelName}`);
      return result.toDataStreamResponse({
        getErrorMessage: (error) => {
          console.error(`Model ${modelName} stream error:`, error);
          return error instanceof Error ? error.message : String(error);
        },
      });
    } catch {
      console.error(`Model ${modelName} failed:`);
      continue;
    }
  }

  return new Response("All Gemini models failed or quota exceeded.", {
    status: 429,
  });
};
