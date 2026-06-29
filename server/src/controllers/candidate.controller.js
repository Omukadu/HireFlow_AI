import asyncHandler from "express-async-handler";
import Candidate from "../models/Candidate.js";
import Application from "../models/Application.js";
import { uploadBuffer } from "../services/upload.service.js";
import { parseResumeBuffer, extractSkills } from "../services/resume.service.js";

export const listCandidates = asyncHandler(async (req, res) => {
  const {
    q, skills, minExperience, maxExperience, location, currentCompany,
    minSalary, maxSalary, noticePeriod, stage, page = 1, limit = 25,
  } = req.query;

  const filter = {};
  if (q) filter.$text = { $search: q };
  if (skills) filter.skills = { $all: String(skills).split(",") };
  if (location) filter.location = { $regex: location, $options: "i" };
  if (currentCompany) filter.currentCompany = { $regex: currentCompany, $options: "i" };
  if (minExperience || maxExperience)
    filter.experienceYears = {
      ...(minExperience && { $gte: Number(minExperience) }),
      ...(maxExperience && { $lte: Number(maxExperience) }),
    };
  if (minSalary || maxSalary)
    filter.expectedSalary = {
      ...(minSalary && { $gte: Number(minSalary) }),
      ...(maxSalary && { $lte: Number(maxSalary) }),
    };
  if (noticePeriod) filter.noticePeriodDays = { $lte: Number(noticePeriod) };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Candidate.find(filter).sort({ aiScore: -1, createdAt: -1 }).skip(skip).limit(Number(limit)),
    Candidate.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), limit: Number(limit) });
});

export const getCandidate = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findById(req.params.id);
  if (!candidate) return res.status(404).json({ message: "Not found" });
  const applications = await Application.find({ candidate: candidate._id })
    .populate("job", "title company")
    .sort({ createdAt: -1 });
  res.json({ candidate, applications });
});

export const createCandidate = asyncHandler(async (req, res) => {
  const c = await Candidate.create(req.body);
  res.status(201).json(c);
});

export const updateCandidate = asyncHandler(async (req, res) => {
  const c = await Candidate.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(c);
});

export const deleteCandidate = asyncHandler(async (req, res) => {
  await Candidate.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file" });
  const { url } = await uploadBuffer(req.file.buffer, "resumes", req.file.originalname);
  const parsed = await parseResumeBuffer(req.file.buffer);
  const skills = extractSkills(parsed.text);

  const candidate = await Candidate.findByIdAndUpdate(
    req.params.id,
    {
      resumeUrl: url,
      resumeText: parsed.text,
      $addToSet: { skills: { $each: skills } },
    },
    { new: true }
  );
  res.json({ candidate, parsedPages: parsed.pages });
});

export const toggleBookmark = asyncHandler(async (req, res) => {
  const cand = await Candidate.findById(req.params.id);
  if (!cand) return res.status(404).json({ message: "Not found" });
  const i = cand.bookmarkedBy.findIndex((u) => u.equals(req.user._id));
  if (i >= 0) cand.bookmarkedBy.splice(i, 1);
  else cand.bookmarkedBy.push(req.user._id);
  await cand.save();
  res.json({ bookmarked: i < 0 });
});
