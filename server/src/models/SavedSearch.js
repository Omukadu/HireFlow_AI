import mongoose from "mongoose";
const { Schema, model } = mongoose;

const savedSearchSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    filters: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default model("SavedSearch", savedSearchSchema);
