import mongoose from "mongoose";
const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["admin", "recruiter", "interviewer", "candidate"],
      default: "candidate",
      index: true,
    },
    company: { type: Schema.Types.ObjectId, ref: "Company" },
    department: { type: Schema.Types.ObjectId, ref: "Department" },
    avatar: String,
    phone: String,
    title: String,
    bio: String,
    refreshTokens: { type: [String], select: false, default: [] },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
    isActive: { type: Boolean, default: true },
    lastLoginAt: Date,
  },
  { timestamps: true }
);

export default model("User", userSchema);
