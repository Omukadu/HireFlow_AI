import mongoose from "mongoose";
const { Schema, model } = mongoose;

const jobSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, index: true },
    company: { type: Schema.Types.ObjectId, ref: "Company", required: true, index: true },
    department: { type: Schema.Types.ObjectId, ref: "Department" },
    recruiter: { type: Schema.Types.ObjectId, ref: "User", index: true },
    location: String,
    workType: { type: String, enum: ["remote", "hybrid", "onsite"], default: "remote" },
    employmentType: {
      type: String,
      enum: ["full_time", "part_time", "contract", "internship"],
      default: "full_time",
    },
    experienceMin: { type: Number, default: 0 },
    experienceMax: { type: Number, default: 0 },
    salaryMin: Number,
    salaryMax: Number,
    salaryCurrency: { type: String, default: "USD" },
    description: String,
    requirements: [String],
    responsibilities: [String],
    skills: [String],
    benefits: [String],
    status: { type: String, enum: ["draft", "open", "paused", "closed"], default: "open", index: true },
    openings: { type: Number, default: 1 },
    applicantsCount: { type: Number, default: 0 },
    aiGenerated: { type: Boolean, default: false },
    publishedAt: Date,
    closesAt: Date,
  },
  { timestamps: true }
);

export default model("Job", jobSchema);
