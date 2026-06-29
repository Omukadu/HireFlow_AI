import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";

import User from "../models/User.js";
import Company from "../models/Company.js";
import Department from "../models/Department.js";
import Job from "../models/Job.js";
import Candidate from "../models/Candidate.js";
import Application from "../models/Application.js";
import Interview from "../models/Interview.js";
import Offer from "../models/Offer.js";
import Notification from "../models/Notification.js";
import TalentPool from "../models/TalentPool.js";
import SavedSearch from "../models/SavedSearch.js";
import ActivityLog from "../models/ActivityLog.js";
import AuditLog from "../models/AuditLog.js";
import Assessment from "../models/Assessment.js";
import Note from "../models/Note.js";

const rand = (a) => a[Math.floor(Math.random() * a.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const sample = (a, n) => [...a].sort(() => Math.random() - 0.5).slice(0, n);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const FIRST = ["Aarav","Liam","Noah","Olivia","Emma","Ava","Sophia","Mia","Isabella","Ethan","Lucas","Mason","Logan","James","Benjamin","Henry","Alexander","Jackson","Sebastian","Aiden","Priya","Ananya","Rohan","Aditi","Kabir","Diya","Arjun","Ishaan","Riya","Vihaan","Saanvi","Aanya","Wei","Hiroshi","Yuki","Mateo","Diego","Sofia","Camila","Luna","Aria","Layla","Zara","Maya","Anika","Tara","Kai","Nina","Ezra","Theo","Iris"];
const LAST = ["Sharma","Patel","Singh","Kumar","Verma","Gupta","Reddy","Iyer","Khan","Mehta","Smith","Johnson","Brown","Davis","Wilson","Anderson","Thomas","Taylor","Moore","Jackson","Martin","Lee","Perez","Nakamura","Suzuki","Garcia","Rodriguez","Hernandez","Lopez","Gonzalez","Chen","Wang","Liu","Zhang","Yang","Park","Kim","Choi","Nguyen","Tran","Reyes","Cruz","Rossi","Bianchi","Costa","Silva","Oliveira","Cohen","Levi","Khan"];

const ROLES_TITLES = [
  "Senior Frontend Engineer","Staff Backend Engineer","Full Stack Engineer","DevOps Engineer",
  "Product Designer","Engineering Manager","Data Engineer","ML Engineer","Mobile Engineer (iOS)",
  "Mobile Engineer (Android)","QA Automation Engineer","Site Reliability Engineer","Solutions Architect",
  "Product Manager","Technical Program Manager","UX Researcher","Growth Marketer","Customer Success Manager",
  "Sales Development Rep","Account Executive","Recruiter","People Partner",
];
const SKILLS = [
  "javascript","typescript","react","node","express","mongodb","sql","python","java","go",
  "aws","docker","kubernetes","graphql","redis","next.js","redux","tailwind","css","figma",
  "product","leadership","scrum","agile","postgres","kafka","spark","tensorflow","pytorch",
];
const LOCATIONS = ["Remote","Bangalore, IN","San Francisco, CA","New York, NY","Berlin, DE","London, UK","Toronto, CA","Singapore","Dubai, AE","Sydney, AU"];
const COMPANY_NAMES = ["Northwind Labs","Acme Robotics","Helios Cloud","Quantum Forge","Atlas Health"];

const STAGES = ["applied","screening","interview","offer","hired","rejected"];

async function clear() {
  await Promise.all([
    User.deleteMany({}), Company.deleteMany({}), Department.deleteMany({}),
    Job.deleteMany({}), Candidate.deleteMany({}), Application.deleteMany({}),
    Interview.deleteMany({}), Offer.deleteMany({}), Notification.deleteMany({}),
    TalentPool.deleteMany({}), SavedSearch.deleteMany({}), ActivityLog.deleteMany({}),
    AuditLog.deleteMany({}), Assessment.deleteMany({}), Note.deleteMany({}),
  ]);
}

async function run() {
  await connectDB();
  console.log("⏳ Clearing existing data…");
  await clear();

  console.log("👥 Companies & departments…");
  const companies = await Company.insertMany(
    COMPANY_NAMES.map((name) => ({
      name, slug: slug(name),
      website: `https://${slug(name)}.example.com`,
      logo: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`,
      industry: rand(["SaaS","Healthcare","FinTech","E-commerce","Robotics"]),
      size: rand(["50-200","200-1000","1000-5000"]),
      location: rand(LOCATIONS),
      description: `${name} builds world-class products.`,
      foundedYear: randInt(2005, 2020),
    }))
  );
  const departments = await Department.insertMany(
    companies.flatMap((c) =>
      ["Engineering","Design","Product","Sales","People"].map((name) => ({ name, company: c._id }))
    )
  );

  console.log("🔐 Demo users…");
  const passHash = (p) => bcrypt.hash(p, 10);
  const [adminHash, recruiterHash, interviewerHash, candidateHash] = await Promise.all([
    passHash("Admin@123"), passHash("Recruit@123"), passHash("Interv@123"), passHash("Candid@123"),
  ]);
  const demo = await User.insertMany([
    { name: "Admin Demo", email: "admin@hireflow.ai", password: adminHash, role: "admin", company: companies[0]._id },
    { name: "Recruiter Demo", email: "recruiter@hireflow.ai", password: recruiterHash, role: "recruiter", company: companies[0]._id, title: "Senior Recruiter" },
    { name: "Interviewer Demo", email: "interviewer@hireflow.ai", password: interviewerHash, role: "interviewer", company: companies[0]._id, title: "Staff Engineer" },
    { name: "Candidate Demo", email: "candidate@hireflow.ai", password: candidateHash, role: "candidate" },
  ]);

  console.log("👔 20 recruiters…");
  const recHash = await passHash("Password@123");
  const recruiters = [];
  for (let i = 0; i < 20; i++) {
    const name = `${rand(FIRST)} ${rand(LAST)}`;
    recruiters.push({
      name,
      email: `recruiter${i + 1}@hireflow.ai`,
      password: recHash,
      role: "recruiter",
      company: rand(companies)._id,
      title: rand(["Recruiter","Senior Recruiter","Talent Partner","Sourcer"]),
      avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(name)}`,
    });
  }
  const recruiterDocs = await User.insertMany(recruiters);
  const allRecruiters = [demo[1], ...recruiterDocs];

  console.log("💼 40 jobs…");
  const jobsDocs = [];
  for (let i = 0; i < 40; i++) {
    const title = rand(ROLES_TITLES);
    const company = rand(companies);
    const skills = sample(SKILLS, randInt(4, 8));
    jobsDocs.push({
      title,
      slug: `${slug(title)}-${i}`,
      company: company._id,
      department: rand(departments.filter((d) => d.company.equals(company._id)))._id,
      recruiter: rand(allRecruiters)._id,
      location: rand(LOCATIONS),
      workType: rand(["remote","hybrid","onsite"]),
      employmentType: rand(["full_time","full_time","full_time","contract","internship"]),
      experienceMin: randInt(0, 4),
      experienceMax: randInt(5, 10),
      salaryMin: randInt(60, 120) * 1000,
      salaryMax: randInt(130, 240) * 1000,
      description: `We're hiring a ${title}. You'll work on impactful problems with a senior team.`,
      requirements: [`${randInt(3,8)}+ years experience`, "Strong fundamentals", "Excellent communication"],
      responsibilities: ["Ship features","Mentor peers","Drive technical decisions","Collaborate cross-functionally"],
      skills,
      benefits: ["Remote-friendly","Equity","Health insurance","Learning budget"],
      status: rand(["open","open","open","paused","draft"]),
      openings: randInt(1, 4),
      publishedAt: new Date(Date.now() - randInt(0, 60) * 86400_000),
    });
  }
  const jobs = await Job.insertMany(jobsDocs);

  console.log("🧑‍🎓 150 candidates…");
  const candDocs = [];
  for (let i = 0; i < 150; i++) {
    const name = `${rand(FIRST)} ${rand(LAST)}`;
    const skills = sample(SKILLS, randInt(4, 10));
    candDocs.push({
      fullName: name,
      email: `candidate${i + 1}@example.com`,
      phone: `+1-555-${randInt(1000,9999)}`,
      location: rand(LOCATIONS),
      currentCompany: rand(["Northwind","Acme","Helios","Quantum","Atlas","Globex","Initech","Umbrella"]),
      currentTitle: rand(ROLES_TITLES),
      experienceYears: randInt(0, 15),
      expectedSalary: randInt(60, 220) * 1000,
      noticePeriodDays: rand([0, 15, 30, 60, 90]),
      skills,
      avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(name)}`,
      summary: `${name} is a ${rand(ROLES_TITLES)} with strong ${skills.slice(0,3).join(", ")} skills.`,
      aiScore: randInt(45, 98),
      atsScore: randInt(50, 99),
      tags: sample(["top-talent","referred","passive","reachout","alumni"], randInt(0,2)),
      source: rand(["linkedin","referral","careers","sourcing","event"]),
      socials: { linkedin: `https://linkedin.com/in/${slug(name)}`, github: `https://github.com/${slug(name)}` },
    });
  }
  const candidates = await Candidate.insertMany(candDocs);

  console.log("📨 300 applications…");
  const appsDocs = [];
  const seen = new Set();
  while (appsDocs.length < 300) {
    const job = rand(jobs);
    const cand = rand(candidates);
    const key = `${job._id}_${cand._id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const stage = rand(STAGES);
    appsDocs.push({
      job: job._id, candidate: cand._id, stage,
      matchScore: randInt(40, 99),
      atsScore: randInt(45, 99),
      timeline: [{ type: "applied", label: "Applied", at: new Date(Date.now() - randInt(0, 45) * 86400_000) }],
      appliedAt: new Date(Date.now() - randInt(0, 45) * 86400_000),
    });
  }
  const applications = await Application.insertMany(appsDocs);
  // bump applicants counts
  for (const j of jobs) {
    const n = applications.filter((a) => a.job.equals(j._id)).length;
    if (n) await Job.findByIdAndUpdate(j._id, { applicantsCount: n });
  }

  console.log("🗓 80 interviews…");
  const interviewable = applications.filter((a) => ["interview","offer","hired"].includes(a.stage));
  const interviewDocs = [];
  for (let i = 0; i < 80 && i < interviewable.length; i++) {
    const a = interviewable[i];
    interviewDocs.push({
      application: a._id, candidate: a.candidate, job: a.job,
      interviewers: [demo[2]._id, rand(allRecruiters)._id],
      round: rand(["Screening","Technical","System Design","Hiring Manager","Onsite"]),
      mode: rand(["video","onsite","phone"]),
      scheduledAt: new Date(Date.now() + randInt(-10, 20) * 86400_000),
      durationMinutes: rand([30, 45, 60]),
      status: rand(["scheduled","scheduled","completed","cancelled"]),
      meetingLink: "https://meet.example.com/" + Math.random().toString(36).slice(2, 10),
    });
  }
  await Interview.insertMany(interviewDocs);

  console.log("🧾 30 offers…");
  const offerable = applications.filter((a) => ["offer","hired"].includes(a.stage)).slice(0, 30);
  await Offer.insertMany(
    offerable.map((a) => ({
      application: a._id, candidate: a.candidate, job: a.job,
      salary: randInt(80, 220) * 1000,
      bonus: randInt(0, 30) * 1000,
      startDate: new Date(Date.now() + randInt(15, 60) * 86400_000),
      expiresAt: new Date(Date.now() + 14 * 86400_000),
      status: rand(["sent","sent","accepted","rejected"]),
      createdBy: demo[1]._id,
    }))
  );

  console.log("🌟 Talent pools, bookmarks, saved searches…");
  await TalentPool.insertMany([
    { name: "Top Frontend Engineers", owner: demo[1]._id, candidates: sample(candidates, 12).map((c) => c._id), tags: ["frontend","react"] },
    { name: "ML Talent", owner: demo[1]._id, candidates: sample(candidates, 8).map((c) => c._id), tags: ["ml","python"] },
    { name: "Design Leaders", owner: demo[1]._id, candidates: sample(candidates, 6).map((c) => c._id), tags: ["design"] },
  ]);
  for (const c of sample(candidates, 18)) {
    c.bookmarkedBy = [demo[1]._id];
    await c.save();
  }
  await SavedSearch.insertMany([
    { user: demo[1]._id, name: "React + 5y+ Remote", filters: { skills: "react", minExperience: 5, location: "Remote" } },
    { user: demo[1]._id, name: "ML Engineers, Bangalore", filters: { skills: "python,tensorflow", location: "Bangalore" } },
  ]);

  console.log("🔔 Notifications, logs, assessments, notes…");
  await Notification.insertMany(
    Array.from({ length: 12 }).map((_, i) => ({
      user: demo[1]._id,
      type: rand(["application","interview","offer","note"]),
      title: rand(["New application","Interview reminder","Offer update","New note"]),
      message: "You have a new update in HireFlow AI.",
      read: i > 5,
    }))
  );
  await ActivityLog.insertMany(
    Array.from({ length: 25 }).map(() => ({
      actor: rand(allRecruiters)._id,
      action: rand(["stage.move","candidate.create","job.update","interview.schedule"]),
      entity: rand(["Application","Candidate","Job","Interview"]),
    }))
  );
  await AuditLog.insertMany(
    Array.from({ length: 15 }).map(() => ({
      actor: demo[0]._id,
      entity: rand(["User","Job","Offer"]),
      action: rand(["update","delete","create"]),
    }))
  );
  await Assessment.insertMany(
    sample(jobs, 6).map((j) => ({
      job: j._id,
      title: `${j.title} assessment`,
      role: j.title,
      difficulty: rand(["easy","medium","hard"]),
      durationMinutes: 60,
      questions: [
        {
          prompt: "Implement a function that returns the n-th Fibonacci number.",
          starterCode: "function fib(n){ /* TODO */ }",
          language: "javascript",
          testCases: [{ input: "10", output: "55" }],
          rubric: "Correctness, efficiency, code clarity",
        },
      ],
      createdBy: demo[1]._id,
    }))
  );
  await Note.insertMany(
    sample(candidates, 30).map((c) => ({
      candidate: c._id,
      author: demo[1]._id,
      body: rand(["Strong communicator.","Great culture fit.","Reach out after Q2.","Needs system design depth."]),
    }))
  );

  console.log("✅ Seed complete.");
  console.log(`
   Demo logins:
   - admin@hireflow.ai / Admin@123
   - recruiter@hireflow.ai / Recruit@123
   - interviewer@hireflow.ai / Interv@123
   - candidate@hireflow.ai / Candid@123
  `);
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
