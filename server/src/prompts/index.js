export const jdGeneratorPrompt = ({ title, company, skills = [], seniority = "mid" }) => `
You are an expert recruiter at ${company || "a top tech company"}.
Write a job description for the role: "${title}" (seniority: ${seniority}).
Required skills: ${skills.join(", ") || "infer from role"}.
Return STRICT JSON with shape:
{
  "title": string,
  "summary": string,
  "responsibilities": string[8],
  "requirements": string[8],
  "niceToHave": string[5],
  "benefits": string[5],
  "skills": string[8]
}
`;

export const resumeAnalysisPrompt = ({ resumeText, jobDescription }) => `
You are an ATS engine. Analyze the resume against the job description.
RESUME:
"""${resumeText.slice(0, 8000)}"""

JOB DESCRIPTION:
"""${(jobDescription || "").slice(0, 4000)}"""

Return STRICT JSON:
{
  "summary": string,
  "atsScore": number,           // 0-100
  "matchScore": number,         // 0-100
  "strengths": string[5],
  "weaknesses": string[5],
  "missingSkills": string[],
  "skillsDetected": string[],
  "yearsExperience": number,
  "fitVerdict": "strong" | "good" | "average" | "poor",
  "recommendation": string
}
`;

export const interviewQuestionsPrompt = ({ role, skills = [], level = "mid", count = 8 }) => `
Generate ${count} high-signal interview questions for a ${level} ${role}.
Focus on: ${skills.join(", ") || "core competencies"}.
Return STRICT JSON:
{
  "rounds": [
    {
      "name": string,
      "questions": [{ "question": string, "rubric": string, "skill": string }]
    }
  ]
}
`;

export const interviewEvaluationPrompt = ({ question, answer, role }) => `
Evaluate this interview answer for a ${role}.
Q: ${question}
A: ${answer}
Return STRICT JSON: { "score": number(0-10), "rationale": string, "redFlags": string[], "followUps": string[3] }
`;

export const candidateRankingPrompt = ({ jobDescription, candidates = [] }) => `
Rank candidates against the job description.
JOB: """${(jobDescription || "").slice(0, 3000)}"""
CANDIDATES (JSON): ${JSON.stringify(candidates).slice(0, 8000)}
Return STRICT JSON:
{
  "ranking": [
    { "candidateId": string, "score": number, "reason": string, "topSkills": string[] }
  ]
}
`;

export const candidateComparisonPrompt = ({ candidates }) => `
Compare these candidates side by side: ${JSON.stringify(candidates).slice(0, 8000)}
Return STRICT JSON:
{
  "criteria": string[],
  "rows": [{ "criterion": string, "values": { [candidateId: string]: string } }],
  "recommendation": string
}
`;

export const codingAssessmentPrompt = ({ role, difficulty = "medium", count = 3 }) => `
Create a ${difficulty} ${count}-question coding assessment for a ${role}.
Return STRICT JSON:
{
  "title": string,
  "durationMinutes": number,
  "questions": [
    { "prompt": string, "starterCode": string, "language": string,
      "testCases": [{ "input": string, "output": string }], "rubric": string }
  ]
}
`;

export const skillGapPrompt = ({ candidate, role }) => `
Identify skill gaps between candidate and target role.
CANDIDATE: ${JSON.stringify(candidate).slice(0, 4000)}
ROLE: ${role}
Return STRICT JSON:
{ "haves": string[], "gaps": string[], "learningPlan": [{ "skill": string, "resources": string[3] }] }
`;

export const resumeImprovementPrompt = ({ resumeText }) => `
Improve this resume. Be concrete and concise.
RESUME: """${resumeText.slice(0, 8000)}"""
Return STRICT JSON: { "suggestions": string[8], "rewrittenSummary": string }
`;

export const hiringInsightsPrompt = ({ metrics }) => `
You are a hiring analyst. Produce insights from these metrics: ${JSON.stringify(metrics)}
Return STRICT JSON: { "insights": string[5], "risks": string[3], "actions": string[5] }
`;

export const recruiterAssistantPrompt = ({ message, context }) => `
You are HireFlow AI, a recruiter copilot. Be concise.
CONTEXT: ${JSON.stringify(context).slice(0, 3000)}
USER: ${message}
Return STRICT JSON: { "reply": string, "suggestedActions": string[3] }
`;
