import mongoose from "mongoose";
const { Schema, model } = mongoose;

const assessmentSchema = new Schema(
  {
    job: { type: Schema.Types.ObjectId, ref: "Job", index: true },
    title: String,
    role: String,
    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium" },
    durationMinutes: { type: Number, default: 60 },
    questions: [
      {
        prompt: String,
        starterCode: String,
        language: String,
        testCases: [{ input: String, output: String }],
        rubric: String,
      },
    ],
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default model("Assessment", assessmentSchema);
