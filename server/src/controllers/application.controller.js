import asyncHandler from "express-async-handler";
import Application from "../models/Application.js";
import Job from "../models/Job.js";

export const createApplication = asyncHandler(async (req, res) => {
  const { job, candidate, coverLetter, resumeUrl } = req.body;
  const app = await Application.create({
    job, candidate, coverLetter, resumeUrl,
    timeline: [{ type: "applied", label: "Applied", by: req.user?._id }],
  });
  await Job.findByIdAndUpdate(job, { $inc: { applicantsCount: 1 } });
  res.status(201).json(app);
});

export const listApplications = asyncHandler(async (req, res) => {
  const { job, candidate, stage } = req.query;
  const filter = {};
  if (job) filter.job = job;
  if (candidate) filter.candidate = candidate;
  if (stage) filter.stage = stage;
  const items = await Application.find(filter)
    .populate("candidate", "fullName email avatar currentTitle skills aiScore")
    .populate("job", "title company")
    .sort({ createdAt: -1 });
  res.json({ items });
});

export const moveStage = asyncHandler(async (req, res) => {
  const { stage, note } = req.body;
  const app = await Application.findById(req.params.id);
  if (!app) return res.status(404).json({ message: "Not found" });
  app.stage = stage;
  app.timeline.push({ type: "stage", label: `Moved to ${stage}`, note, by: req.user._id });
  await app.save();
  res.json(app);
});

export const addTimeline = asyncHandler(async (req, res) => {
  const { type, label, note } = req.body;
  const app = await Application.findById(req.params.id);
  if (!app) return res.status(404).json({ message: "Not found" });
  app.timeline.push({ type, label, note, by: req.user._id });
  await app.save();
  res.json(app);
});

export const pipeline = asyncHandler(async (req, res) => {
  const { job } = req.query;
  const filter = job ? { job } : {};
  const apps = await Application.find(filter)
    .populate("candidate", "fullName avatar currentTitle aiScore skills")
    .populate("job", "title")
    .sort({ updatedAt: -1 });
  const stages = ["applied", "screening", "interview", "offer", "hired", "rejected"];
  const board = Object.fromEntries(stages.map((s) => [s, []]));
  for (const a of apps) board[a.stage].push(a);
  res.json({ board });
});
