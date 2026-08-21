import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateActionItems(
  transcript: string
) {

  const response =
    await ai.models.generateContent({

      model: "gemini-2.0-flash",

      contents: `
Analyze this meeting transcript.

Extract only the action items.

Rules:

- Do NOT use '**'

- Do NOT add headings like:
  "Here are the action items from the meeting"

- Use this exact format:

Action Item 1:

Task: ...

Responsible Person: ...

Deadline: ...

Action Item 2:

Task: ...

Responsible Person: ...

Deadline: ...

- If the responsible person is not explicitly mentioned, infer it if possible.

- If no deadline is mentioned, write:
Deadline: Not specified

- Keep each action item concise.

Transcript:

${transcript}
`,

    });

  return response.text ?? "";
}