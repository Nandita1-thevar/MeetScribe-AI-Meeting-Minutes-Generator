import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateDecisions(
  transcript: string
) {

  const response =
    await ai.models.generateContent({

      model: "gemini-2.0-flash",

      contents: `
Analyze this meeting transcript.

Extract only the decisions, agreed actions, proposals, recommendations, and conclusions.

Rules:

- Each point must start with '-'

- Keep these labels when appropriate:

Decision:
Agreed Action:
Proposal/Pending Action:

- Do NOT use '**'

- Do NOT add headings such as:
  "Here are the extracted decisions"
  "Here are the decisions"

- Do NOT explain anything.

- Keep every point short and concise.

- If no decisions exist, infer the most important agreed outcomes.

Transcript:

${transcript}
`,

    });

  return response.text ?? "";
}