import mongoose from "mongoose";
const { Schema, model } = mongoose;

const auditLogSchema = new Schema(
  {
    actor: { type: Schema.Types.ObjectId, ref: "User" },
    entity: String,
    entityId: Schema.Types.ObjectId,
    before: Schema.Types.Mixed,
    after: Schema.Types.Mixed,
    action: String,
  },
  { timestamps: true }
);

export default model("AuditLog", auditLogSchema);
