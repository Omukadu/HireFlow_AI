import mongoose from "mongoose";
const { Schema, model } = mongoose;

const activityLogSchema = new Schema(
  {
    actor: { type: Schema.Types.ObjectId, ref: "User", index: true },
    action: { type: String, required: true },
    entity: String,
    entityId: Schema.Types.ObjectId,
    meta: Schema.Types.Mixed,
    ip: String,
  },
  { timestamps: true }
);

export default model("ActivityLog", activityLogSchema);
