import {
  jdGeneratorPrompt,
  resumeAnalysisPrompt,
  interviewQuestionsPrompt,
  interviewEvaluationPrompt,
  candidateRankingPrompt,
  candidateComparisonPrompt,
  codingAssessmentPrompt,
  skillGapPrompt,
  resumeImprovementPrompt,
  hiringInsightsPrompt,
  recruiterAssistantPrompt,
} from "../prompts/index.js";
import { runGeminiJSON } from "./gemini.service.js";

export const aiGenerateJD = (input) =>
  runGeminiJSON(jdGeneratorPrompt(input), {
    fallback: {
      title: input.title,
      summary: `We are hiring a ${input.title}.`,
      responsibilities: ["Own delivery", "Collaborate cross-functionally", "Drive quality"],
      requirements: ["3+ years experience", "Strong communication"],
      niceToHave: ["OSS contributions"],
      benefits: ["Remote-friendly", "Equity", "Health insurance"],
      skills: input.skills || [],
    },
  });

export const aiAnalyzeResume = (input) =>
  runGeminiJSON(resumeAnalysisPrompt(input), {
    fallback: {
      summary: "Resume processed.",
      atsScore: 72,
      matchScore: 68,
      strengths: ["Relevant experience"],
      weaknesses: ["Missing keywords"],
      missingSkills: [],
      skillsDetected: [],
      yearsExperience: 3,
      fitVerdict: "good",
      recommendation: "Move to screening.",
    },
  });

export const aiInterviewQuestions = (input) =>
  runGeminiJSON(interviewQuestionsPrompt(input), {
    fallback: {
      rounds: [
        {
          name: "Technical",
          questions: [
            { question: "Walk me through a recent project.", rubric: "Clarity, impact", skill: "communication" },
          ],
        },
      ],
    },
  });

export const aiInterviewEvaluate = (input) =>
  runGeminiJSON(interviewEvaluationPrompt(input), {
    fallback: { score: 7, rationale: "Solid answer", redFlags: [], followUps: ["Tell me more about X"] },
  });

export const aiRankCandidates = (input) =>
  runGeminiJSON(candidateRankingPrompt(input), {
    fallback: { ranking: input.candidates.map((c) => ({ candidateId: c.id, score: 70, reason: "", topSkills: [] })) },
  });

export const aiCompareCandidates = (input) =>
  runGeminiJSON(candidateComparisonPrompt(input), {
    fallback: { criteria: [], rows: [], recommendation: "" },
  });

export const aiCodingAssessment = (input) =>
  runGeminiJSON(codingAssessmentPrompt(input), {
    fallback: {
      title: `${input.role} assessment`,
      durationMinutes: 60,
      questions: [],
    },
  });

export const aiSkillGap = (input) =>
  runGeminiJSON(skillGapPrompt(input), { fallback: { haves: [], gaps: [], learningPlan: [] } });

export const aiResumeImprovement = (input) =>
  runGeminiJSON(resumeImprovementPrompt(input), {
    fallback: { suggestions: [], rewrittenSummary: "" },
  });

export const aiHiringInsights = (input) =>
  runGeminiJSON(hiringInsightsPrompt(input), {
    fallback: { insights: [], risks: [], actions: [] },
  });

export const aiAssistant = (input) =>
  runGeminiJSON(recruiterAssistantPrompt(input), {
    fallback: { reply: "I'm here to help with hiring tasks.", suggestedActions: [] },
  });
