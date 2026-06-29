import asyncHandler from "express-async-handler";
import Offer from "../models/Offer.js";
import Application from "../models/Application.js";

export const listOffers = asyncHandler(async (req, res) => {
  const items = await Offer.find()
    .populate("candidate", "fullName avatar email")
    .populate("job", "title")
    .sort({ createdAt: -1 });
  res.json({ items });
});

export const createOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.create({ ...req.body, createdBy: req.user._id });
  await Application.findByIdAndUpdate(req.body.application, {
    stage: "offer",
    $push: { timeline: { type: "offer", label: "Offer sent", by: req.user._id } },
  });
  res.status(201).json(offer);
});

export const updateOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(offer);
});

export const respondOffer = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const offer = await Offer.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (status === "accepted") {
    await Application.findByIdAndUpdate(offer.application, {
      stage: "hired",
      $push: { timeline: { type: "hired", label: "Offer accepted" } },
    });
  }
  res.json(offer);
});
