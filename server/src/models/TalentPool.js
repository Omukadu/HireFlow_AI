import mongoose from "mongoose";
const { Schema, model } = mongoose;

const talentPoolSchema = new Schema(
  {
    name: { type: String, required: true },
    description: String,
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    candidates: [{ type: Schema.Types.ObjectId, ref: "Candidate" }],
    tags: [String],
  },
  { timestamps: true }
);

export default model("TalentPool", talentPoolSchema);
