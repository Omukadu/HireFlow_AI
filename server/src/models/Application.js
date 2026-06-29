import mongoose from "mongoose";
const { Schema, model } = mongoose;

const timelineEntry = new Schema(
  {
    type: String,
    label: String,
    note: String,
    by: { type: Schema.Types.ObjectId, ref: "User" },
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const applicationSchema = new Schema(
  {
    job: { type: Schema.Types.ObjectId, ref: "Job", required: true, index: true },
    candidate: { type: Schema.Types.ObjectId, ref: "Candidate", required: true, index: true },
    stage: {
      type: String,
      enum: ["applied", "screening", "interview", "offer", "hired", "rejected"],
      default: "applied",
      index: true,
    },
    matchScore: { type: Number, default: 0 },
    atsScore: { type: Number, default: 0 },
    resumeUrl: String,
    coverLetter: String,
    timeline: [timelineEntry],
    rejectionReason: String,
    appliedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });

export default model("Application", applicationSchema);
