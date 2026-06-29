import api from "./axios.js";
export const aiApi = {
  generateJD: (data) => api.post("/ai/jd", data).then((r) => r.data),
  analyzeResume: (data) => api.post("/ai/analyze-resume", data).then((r) => r.data),
  interviewQuestions: (data) => api.post("/ai/interview-questions", data).then((r) => r.data),
  evaluateAnswer: (data) => api.post("/ai/evaluate-answer", data).then((r) => r.data),
  rank: (data) => api.post("/ai/rank", data).then((r) => r.data),
  compare: (data) => api.post("/ai/compare", data).then((r) => r.data),
  assessment: (data) => api.post("/ai/assessment", data).then((r) => r.data),
  skillGap: (data) => api.post("/ai/skill-gap", data).then((r) => r.data),
  resumeImprove: (data) => api.post("/ai/resume-improve", data).then((r) => r.data),
  insights: (data) => api.post("/ai/insights", data).then((r) => r.data),
  assistant: (data) => api.post("/ai/assistant", data).then((r) => r.data),
};
