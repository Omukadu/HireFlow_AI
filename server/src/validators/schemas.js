import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(80).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(120).required(),
  role: Joi.string().valid("admin", "recruiter", "interviewer", "candidate"),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const forgotSchema = Joi.object({ email: Joi.string().email().required() });
export const resetSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(8).required(),
});

export const jobSchema = Joi.object({
  title: Joi.string().required(),
  company: Joi.string(),
  department: Joi.string().allow(null, ""),
  location: Joi.string().allow(""),
  workType: Joi.string().valid("remote", "hybrid", "onsite"),
  employmentType: Joi.string().valid("full_time", "part_time", "contract", "internship"),
  experienceMin: Joi.number().min(0),
  experienceMax: Joi.number().min(0),
  salaryMin: Joi.number(),
  salaryMax: Joi.number(),
  description: Joi.string().allow(""),
  requirements: Joi.array().items(Joi.string()),
  responsibilities: Joi.array().items(Joi.string()),
  skills: Joi.array().items(Joi.string()),
  benefits: Joi.array().items(Joi.string()),
  status: Joi.string().valid("draft", "open", "paused", "closed"),
  openings: Joi.number().min(1),
});

export const candidateSchema = Joi.object({
  fullName: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().allow(""),
  location: Joi.string().allow(""),
  currentCompany: Joi.string().allow(""),
  currentTitle: Joi.string().allow(""),
  experienceYears: Joi.number().min(0),
  expectedSalary: Joi.number(),
  noticePeriodDays: Joi.number(),
  skills: Joi.array().items(Joi.string()),
  tags: Joi.array().items(Joi.string()),
  socials: Joi.object({
    linkedin: Joi.string().allow(""),
    github: Joi.string().allow(""),
    portfolio: Joi.string().allow(""),
  }),
});
