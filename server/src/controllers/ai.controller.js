import asyncHandler from "express-async-handler";
import * as ai from "../services/ai.service.js";
import Candidate from "../models/Candidate.js";
import Job from "../models/Job.js";

export const generateJD = asyncHandler(async (req, res) => res.json(await ai.aiGenerateJD(req.body)));

export const analyzeResume = asyncHandler(async (req, res) => {
  const { candidateId, jobId } = req.body;
  const cand = await Candidate.findById(candidateId).select("+resumeText");
  const job = jobId ? await Job.findById(jobId) : null;
  const out = await ai.aiAnalyzeResume({
    resumeText: cand?.resumeText || "",
    jobDescription: job?.description || "",
  });
  if (cand) {
    cand.aiScore = out.matchScore || cand.aiScore;
    cand.atsScore = out.atsScore || cand.atsScore;
    cand.summary = out.summary || cand.summary;
    await cand.save();
  }
  res.json(out);
});

export const interviewQuestions = asyncHandler(async (req, res) =>
  res.json(await ai.aiInterviewQuestions(req.body))
);

export const evaluateAnswer = asyncHandler(async (req, res) =>
  res.json(await ai.aiInterviewEvaluate(req.body))
);

export const rankCandidates = asyncHandler(async (req, res) => {
  const { jobId, candidateIds } = req.body;
  const job = await Job.findById(jobId);
  const candidates = await Candidate.find({ _id: { $in: candidateIds } });
  const payload = candidates.map((c) => ({
    id: String(c._id),
    name: c.fullName,
    skills: c.skills,
    experienceYears: c.experienceYears,
    title: c.currentTitle,
  }));
  res.json(await ai.aiRankCandidates({ jobDescription: job?.description || "", candidates: payload }));
});

export const compareCandidates = asyncHandler(async (req, res) => {
  const { candidateIds } = req.body;
  const candidates = await Candidate.find({ _id: { $in: candidateIds } });
  res.json(await ai.aiCompareCandidates({ candidates }));
});

export const codingAssessment = asyncHandler(async (req, res) =>
  res.json(await ai.aiCodingAssessment(req.body))
);

export const skillGap = asyncHandler(async (req, res) => {
  const { candidateId, role } = req.body;
  const candidate = await Candidate.findById(candidateId);
  res.json(await ai.aiSkillGap({ candidate, role }));
});

export const resumeImprovement = asyncHandler(async (req, res) => {
  const { candidateId } = req.body;
  const cand = await Candidate.findById(candidateId).select("+resumeText");
  res.json(await ai.aiResumeImprovement({ resumeText: cand?.resumeText || "" }));
});

export const hiringInsights = asyncHandler(async (req, res) =>
  res.json(await ai.aiHiringInsights(req.body))
);

export const assistant = asyncHandler(async (req, res) =>
  res.json(await ai.aiAssistant(req.body))
);
