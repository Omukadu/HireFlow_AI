import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";
const isDummy = !apiKey || apiKey.startsWith("dummy");

const client = isDummy ? null : new GoogleGenerativeAI(apiKey);

/**
 * Run a Gemini prompt and parse a JSON response.
 * Falls back to a deterministic stub when API key is dummy/missing,
 * so the app keeps working end-to-end without real credentials.
 */
export async function runGeminiJSON(prompt, { fallback = {} } = {}) {
  if (isDummy) {
    return { ...fallback, _stub: true };
  }
  const model = client.getGenerativeModel({
    model: modelName,
    generationConfig: { responseMimeType: "application/json" },
  });
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text, _parseError: true, ...fallback };
  }
}

export async function runGeminiText(prompt) {
  if (isDummy) return "AI response unavailable (dummy key). Configure GEMINI_API_KEY.";
  const model = client.getGenerativeModel({ model: modelName });
  const result = await model.generateContent(prompt);
  return result.response.text();
}
