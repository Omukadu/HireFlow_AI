import mongoose from "mongoose";
const { Schema, model } = mongoose;

const companySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    website: String,
    logo: String,
    industry: String,
    size: String,
    location: String,
    description: String,
    foundedYear: Number,
    socials: {
      linkedin: String,
      twitter: String,
      github: String,
    },
  },
  { timestamps: true }
);

export default model("Company", companySchema);
