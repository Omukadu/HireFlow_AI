import asyncHandler from "express-async-handler";
import Interview from "../models/Interview.js";
import Application from "../models/Application.js";

export const listInterviews = asyncHandler(async (req, res) => {
  const { from, to, status } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (from || to)
    filter.scheduledAt = {
      ...(from && { $gte: new Date(from) }),
      ...(to && { $lte: new Date(to) }),
    };
  const items = await Interview.find(filter)
    .populate("candidate", "fullName avatar email")
    .populate("job", "title")
    .populate("interviewers", "name avatar")
    .sort({ scheduledAt: 1 });
  res.json({ items });
});

export const getInterview = asyncHandler(async (req, res) => {
  const i = await Interview.findById(req.params.id)
    .populate("candidate")
    .populate("job")
    .populate("interviewers", "name avatar email");
  res.json(i);
});

export const scheduleInterview = asyncHandler(async (req, res) => {
  const { applicationId, ...rest } = req.body;
  const app = await Application.findById(applicationId);
  if (!app) return res.status(404).json({ message: "Application not found" });
  const interview = await Interview.create({
    application: app._id,
    candidate: app.candidate,
    job: app.job,
    ...rest,
  });
  app.timeline.push({ type: "interview_scheduled", label: `Interview ${rest.round || ""}`, by: req.user._id });
  if (app.stage === "applied" || app.stage === "screening") app.stage = "interview";
  await app.save();
  res.status(201).json(interview);
});

export const submitFeedback = asyncHandler(async (req, res) => {
  const { rating, recommend, notes } = req.body;
  const i = await Interview.findById(req.params.id);
  if (!i) return res.status(404).json({ message: "Not found" });
  i.feedback.push({ by: req.user._id, rating, recommend, notes, submittedAt: new Date() });
  i.status = "completed";
  await i.save();
  res.json(i);
});
