import asyncHandler from "express-async-handler";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

export const listJobs = asyncHandler(async (req, res) => {
  const { q, status, workType, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: "i" };
  if (status) filter.status = status;
  if (workType) filter.workType = workType;
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Job.find(filter)
      .populate("company", "name logo")
      .populate("department", "name")
      .populate("recruiter", "name avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Job.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), limit: Number(limit) });
});

export const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate("company", "name logo website")
    .populate("department", "name")
    .populate("recruiter", "name avatar email");
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
});

export const createJob = asyncHandler(async (req, res) => {
  const job = await Job.create({
    ...req.body,
    recruiter: req.user._id,
    company: req.body.company || req.user.company,
    publishedAt: req.body.status === "open" ? new Date() : undefined,
  });
  res.status(201).json(job);
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
});

export const deleteJob = asyncHandler(async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export const jobApplications = asyncHandler(async (req, res) => {
  const items = await Application.find({ job: req.params.id })
    .populate("candidate", "fullName email avatar currentTitle currentCompany skills aiScore")
    .sort({ createdAt: -1 });
  res.json({ items });
});
