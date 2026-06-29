import mongoose from "mongoose";
const { Schema, model } = mongoose;

const noteSchema = new Schema(
  {
    candidate: { type: Schema.Types.ObjectId, ref: "Candidate", index: true },
    application: { type: Schema.Types.ObjectId, ref: "Application" },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    body: { type: String, required: true },
    visibility: { type: String, enum: ["team", "private"], default: "team" },
  },
  { timestamps: true }
);

export default model("Note", noteSchema);
