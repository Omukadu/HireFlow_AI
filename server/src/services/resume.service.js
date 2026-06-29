import pdfParse from "pdf-parse";

export async function parseResumeBuffer(buffer) {
  try {
    const data = await pdfParse(buffer);
    return { text: data.text, pages: data.numpages };
  } catch (e) {
    return { text: "", pages: 0, error: e.message };
  }
}

/** Heuristic skill extraction used as a baseline before AI enrichment. */
export function extractSkills(text = "") {
  const dict = [
    "javascript","typescript","react","node","express","mongodb","sql","python",
    "java","go","aws","docker","kubernetes","graphql","redis","next.js","redux",
    "tailwind","css","html","figma","product","leadership","scrum","agile",
  ];
  const lower = text.toLowerCase();
  return Array.from(new Set(dict.filter((s) => lower.includes(s))));
}
