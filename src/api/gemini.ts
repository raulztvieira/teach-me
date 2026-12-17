import { GoogleGenAI } from "@google/genai";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function sendMessage(messages: Message[]) {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    // O Gemini usa "model" no lugar de "assistant"
    contents: messages.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    })),
  });

  return {
    role: "assistant" as const,
    content: response.text || "",
  };
}
