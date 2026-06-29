# HireFlow AI

Production-style AI-powered Applicant Tracking System built on the MERN stack.

## Stack

- **Frontend** — React 19, Vite, JavaScript, React Router DOM, Axios, Context API, Tailwind CSS, React Hook Form, Recharts
- **Backend** — Node.js, Express, MongoDB + Mongoose, JWT, Multer, pdf-parse, Cloudinary, Google Gemini API

## Folder layout

```
HireFlow-AI/
├── client/        # Vite + React 19 SPA
├── server/        # Express API + Mongoose models + Gemini service
├── README.md
└── .gitignore
```

## Quick start

```bash
# 1. backend
cd server
cp .env.example .env          # fill in real credentials
npm install
npm run seed                  # populate MongoDB with realistic demo data
npm run dev                   # http://localhost:5000

# 2. frontend (new terminal)
cd client
cp .env.example .env
npm install
npm run dev                   # http://localhost:5173
```

## Sample credentials (after `npm run seed`)

| Role        | Email                   | Password    |
| ----------- | ----------------------- | ----------- |
| Admin       | admin@hireflow.ai       | Admin@123   |
| Recruiter   | recruiter@hireflow.ai   | Recruit@123 |
| Interviewer | interviewer@hireflow.ai | Interv@123  |
| Candidate   | candidate@hireflow.ai   | Candid@123  |

## API documentation

See [`server/README.md`](./server/README.md) for the full REST surface (auth, jobs, candidates, applications, interviews, offers, AI, analytics, settings).

## Architecture

- **MVC** on the backend — `routes → controllers → services → models`.
- **API layer** on the frontend — components call `src/api/*.api.js`, which call a single shared Axios instance with JWT refresh interceptors. Components never use `fetch`.
- **Context API** is reserved for cross-cutting client state (auth, theme, user, notifications). API data is always fetched per page via the API layer.
- **Gemini prompts** live in `server/prompts/`, never inside controllers. The reusable `geminiService` returns structured JSON.

## Features

Authentication (JWT access + refresh, forgot/reset), role-based access (Admin / Recruiter / Interviewer / Candidate), Career Portal, Candidate Portal, Company & Department management, Job CRUD, Candidate CRUD, Resume upload (Multer → Cloudinary) and parsing (pdf-parse), Candidate timeline, Talent Pool, Bookmarks, Saved Searches, Interview scheduling & feedback, Offer management, Recruiter notes, Notification center, Analytics dashboard, Reports, Admin panel, Activity & Audit logs, PDF/Excel/CSV exports.

### AI features (Gemini)

JD generator, resume analysis, resume summary, resume score, ATS compatibility, job-match score, candidate ranking, candidate comparison, interview question generator, interview evaluation, resume improvement, hiring insights, skill gap analysis, recruiter AI assistant, coding assessment generator.
