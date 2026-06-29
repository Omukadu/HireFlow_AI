import mongoose from "mongoose";
const { Schema, model } = mongoose;

const departmentSchema = new Schema(
  {
    name: { type: String, required: true },
    company: { type: Schema.Types.ObjectId, ref: "Company", required: true, index: true },
    head: { type: Schema.Types.ObjectId, ref: "User" },
    description: String,
  },
  { timestamps: true }
);

export default model("Department", departmentSchema);
