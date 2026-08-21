import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateSummary(
  transcript: string
) {

  const response =
    await ai.models.generateContent({

      model: "gemini-2.0-flash",

      contents: `
Summarize this meeting transcript.

Rules:

- Use concise bullet points
- Plain English
- No markdown symbols

Transcript:

${transcript}
`,

    });

  return response.text ?? "";
}