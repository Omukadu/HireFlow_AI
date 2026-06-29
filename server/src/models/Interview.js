import mongoose from "mongoose";
const { Schema, model } = mongoose;

const interviewSchema = new Schema(
  {
    application: { type: Schema.Types.ObjectId, ref: "Application", required: true, index: true },
    candidate: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
    job: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    interviewers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    round: { type: String, default: "Screening" },
    mode: { type: String, enum: ["onsite", "video", "phone"], default: "video" },
    location: String,
    meetingLink: String,
    scheduledAt: { type: Date, required: true },
    durationMinutes: { type: Number, default: 45 },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled", "no_show"],
      default: "scheduled",
      index: true,
    },
    feedback: [
      {
        by: { type: Schema.Types.ObjectId, ref: "User" },
        rating: Number,
        recommend: { type: String, enum: ["strong_yes", "yes", "no", "strong_no"] },
        notes: String,
        submittedAt: Date,
      },
    ],
    aiQuestions: [String],
    aiEvaluation: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default model("Interview", interviewSchema);
