import mongoose from "mongoose";
const { Schema, model } = mongoose;

const candidateSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, index: true },
    phone: String,
    location: String,
    currentCompany: String,
    currentTitle: String,
    experienceYears: { type: Number, default: 0 },
    expectedSalary: Number,
    currency: { type: String, default: "USD" },
    noticePeriodDays: { type: Number, default: 0 },
    skills: [String],
    education: [
      {
        school: String,
        degree: String,
        field: String,
        startYear: Number,
        endYear: Number,
      },
    ],
    workHistory: [
      {
        company: String,
        title: String,
        startDate: Date,
        endDate: Date,
        description: String,
      },
    ],
    socials: {
      linkedin: String,
      github: String,
      portfolio: String,
    },
    resumeUrl: String,
    resumeText: { type: String, select: false },
    avatar: String,
    summary: String,
    aiScore: { type: Number, default: 0 },
    atsScore: { type: Number, default: 0 },
    tags: [String],
    bookmarkedBy: [{ type: Schema.Types.ObjectId, ref: "User" }],
    talentPools: [{ type: Schema.Types.ObjectId, ref: "TalentPool" }],
    source: { type: String, default: "direct" },
  },
  { timestamps: true }
);

candidateSchema.index({ skills: 1 });
candidateSchema.index({ fullName: "text", currentTitle: "text", skills: "text" });

export default model("Candidate", candidateSchema);
