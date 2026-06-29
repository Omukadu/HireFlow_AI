import asyncHandler from "express-async-handler";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import Candidate from "../models/Candidate.js";
import Interview from "../models/Interview.js";
import Offer from "../models/Offer.js";

export const dashboard = asyncHandler(async (_req, res) => {
  const [openJobs, totalCandidates, activeApps, interviewsThisWeek, offersOut] = await Promise.all([
    Job.countDocuments({ status: "open" }),
    Candidate.countDocuments(),
    Application.countDocuments({ stage: { $nin: ["hired", "rejected"] } }),
    Interview.countDocuments({
      scheduledAt: {
        $gte: new Date(),
        $lte: new Date(Date.now() + 7 * 86400_000),
      },
    }),
    Offer.countDocuments({ status: "sent" }),
  ]);

  const funnel = await Application.aggregate([
    { $group: { _id: "$stage", count: { $sum: 1 } } },
  ]);

  const recentApplications = await Application.find()
    .populate("candidate", "fullName avatar currentTitle")
    .populate("job", "title")
    .sort({ createdAt: -1 })
    .limit(8);

  const trend = await Application.aggregate([
    { $match: { createdAt: { $gte: new Date(Date.now() - 30 * 86400_000) } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    kpis: { openJobs, totalCandidates, activeApps, interviewsThisWeek, offersOut },
    funnel,
    trend,
    recentApplications,
  });
});

export const hiringFunnel = asyncHandler(async (_req, res) => {
  const funnel = await Application.aggregate([
    { $group: { _id: "$stage", count: { $sum: 1 } } },
  ]);
  res.json({ funnel });
});

export const timeToHire = asyncHandler(async (_req, res) => {
  const hired = await Application.aggregate([
    { $match: { stage: "hired" } },
    { $project: { days: { $divide: [{ $subtract: ["$updatedAt", "$createdAt"] }, 86400_000] } } },
    { $group: { _id: null, avg: { $avg: "$days" }, count: { $sum: 1 } } },
  ]);
  res.json(hired[0] || { avg: 0, count: 0 });
});

export const sourceBreakdown = asyncHandler(async (_req, res) => {
  const items = await Candidate.aggregate([
    { $group: { _id: "$source", count: { $sum: 1 } } },
  ]);
  res.json({ items });
});
