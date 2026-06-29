import mongoose from "mongoose";
const { Schema, model } = mongoose;

const offerSchema = new Schema(
  {
    application: { type: Schema.Types.ObjectId, ref: "Application", required: true, index: true },
    candidate: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
    job: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    salary: Number,
    currency: { type: String, default: "USD" },
    bonus: Number,
    equity: String,
    startDate: Date,
    expiresAt: Date,
    status: {
      type: String,
      enum: ["draft", "sent", "accepted", "rejected", "withdrawn"],
      default: "draft",
      index: true,
    },
    notes: String,
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default model("Offer", offerSchema);
