import asyncHandler from "express-async-handler";
import Company from "../models/Company.js";
import Department from "../models/Department.js";
import Notification from "../models/Notification.js";
import TalentPool from "../models/TalentPool.js";
import SavedSearch from "../models/SavedSearch.js";
import Note from "../models/Note.js";
import ActivityLog from "../models/ActivityLog.js";
import AuditLog from "../models/AuditLog.js";
import User from "../models/User.js";

// --- companies / departments ---
export const listCompanies = asyncHandler(async (_req, res) =>
  res.json({ items: await Company.find().sort({ name: 1 }) })
);
export const createCompany = asyncHandler(async (req, res) =>
  res.status(201).json(await Company.create(req.body))
);
export const updateCompany = asyncHandler(async (req, res) =>
  res.json(await Company.findByIdAndUpdate(req.params.id, req.body, { new: true }))
);
export const listDepartments = asyncHandler(async (req, res) => {
  const filter = req.query.company ? { company: req.query.company } : {};
  res.json({ items: await Department.find(filter).populate("head", "name avatar") });
});
export const createDepartment = asyncHandler(async (req, res) =>
  res.status(201).json(await Department.create(req.body))
);

// --- notifications ---
export const myNotifications = asyncHandler(async (req, res) =>
  res.json({ items: await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50) })
);
export const markNotificationRead = asyncHandler(async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { read: true });
  res.json({ ok: true });
});
export const markAllNotificationsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
  res.json({ ok: true });
});

// --- talent pools ---
export const listPools = asyncHandler(async (req, res) =>
  res.json({ items: await TalentPool.find({ owner: req.user._id }).populate("candidates", "fullName avatar currentTitle") })
);
export const createPool = asyncHandler(async (req, res) =>
  res.status(201).json(await TalentPool.create({ ...req.body, owner: req.user._id }))
);
export const addToPool = asyncHandler(async (req, res) => {
  const pool = await TalentPool.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { candidates: req.body.candidateId } },
    { new: true }
  );
  res.json(pool);
});

// --- saved searches ---
export const listSavedSearches = asyncHandler(async (req, res) =>
  res.json({ items: await SavedSearch.find({ user: req.user._id }).sort({ createdAt: -1 }) })
);
export const createSavedSearch = asyncHandler(async (req, res) =>
  res.status(201).json(await SavedSearch.create({ ...req.body, user: req.user._id }))
);
export const deleteSavedSearch = asyncHandler(async (req, res) => {
  await SavedSearch.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ ok: true });
});

// --- notes ---
export const listNotes = asyncHandler(async (req, res) => {
  const filter = req.query.candidate ? { candidate: req.query.candidate } : {};
  res.json({ items: await Note.find(filter).populate("author", "name avatar").sort({ createdAt: -1 }) });
});
export const createNote = asyncHandler(async (req, res) =>
  res.status(201).json(await Note.create({ ...req.body, author: req.user._id }))
);

// --- admin / logs ---
export const listUsers = asyncHandler(async (_req, res) =>
  res.json({ items: await User.find().sort({ createdAt: -1 }) })
);
export const listActivity = asyncHandler(async (_req, res) =>
  res.json({ items: await ActivityLog.find().populate("actor", "name avatar").sort({ createdAt: -1 }).limit(100) })
);
export const listAudit = asyncHandler(async (_req, res) =>
  res.json({ items: await AuditLog.find().populate("actor", "name avatar").sort({ createdAt: -1 }).limit(100) })
);
