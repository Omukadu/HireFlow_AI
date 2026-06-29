import mongoose from "mongoose";
const { Schema, model } = mongoose;

const notificationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: String,
    title: String,
    message: String,
    link: String,
    read: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

export default model("Notification", notificationSchema);
