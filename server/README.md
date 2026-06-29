# HireFlow AI — REST API

Base URL: `http://localhost:5000/api`

All authenticated routes require `Authorization: Bearer <accessToken>`.

## Auth (`/auth`)
| Method | Path | Body | Notes |
|---|---|---|---|
| POST | `/register` | name, email, password, role? | issues tokens |
| POST | `/login` | email, password | issues tokens |
| POST | `/refresh` | refreshToken | rotates token |
| POST | `/logout` | refreshToken | auth |
| GET  | `/me` | — | auth |
| POST | `/forgot-password` | email | returns demo reset token |
| POST | `/reset-password` | token, password | |

## Jobs (`/jobs`)
List/get public; create/update/delete recruiter+admin.
`GET /jobs/:id/applications` — applicants for a job (auth).

## Candidates (`/candidates`)
List with filters: `q, skills, minExperience, maxExperience, location, currentCompany, minSalary, maxSalary, noticePeriod, page, limit`.
`POST /:id/resume` (multipart `file`) — uploads to Cloudinary + parses with pdf-parse.
`POST /:id/bookmark` — toggle bookmark.

## Applications (`/applications`)
- `GET /` filters `job, candidate, stage`
- `GET /pipeline?job=…` — kanban-shaped response
- `POST /` apply (public from career portal)
- `POST /:id/stage` move stage
- `POST /:id/timeline` add timeline entry

## Interviews (`/interviews`)
List, get, schedule, submit feedback.

## Offers (`/offers`)
List, create, update, `POST /:id/respond` (accept/reject).

## Analytics (`/analytics`)
`/dashboard`, `/funnel`, `/time-to-hire`, `/sources`

## AI (`/ai`)
All auth. Each endpoint returns structured JSON (Gemini or deterministic stub when `GEMINI_API_KEY` is dummy).
- `POST /jd` — job description generator
- `POST /analyze-resume` — `{ candidateId, jobId? }`
- `POST /interview-questions` — `{ role, skills, level, count }`
- `POST /evaluate-answer` — `{ question, answer, role }`
- `POST /rank` — `{ jobId, candidateIds[] }`
- `POST /compare` — `{ candidateIds[] }`
- `POST /assessment` — `{ role, difficulty, count }`
- `POST /skill-gap` — `{ candidateId, role }`
- `POST /resume-improve` — `{ candidateId }`
- `POST /insights` — `{ metrics }`
- `POST /assistant` — `{ message, context }`

## Misc
Companies, departments, notifications, talent pools, saved searches, notes, admin users/activity/audit.
