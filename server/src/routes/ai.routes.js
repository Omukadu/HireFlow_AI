import { Router } from "express";
import * as c from "../controllers/ai.controller.js";
import { authRequired } from "../middlewares/auth.middleware.js";

const r = Router();
r.use(authRequired);
r.post("/jd", c.generateJD);
r.post("/analyze-resume", c.analyzeResume);
r.post("/interview-questions", c.interviewQuestions);
r.post("/evaluate-answer", c.evaluateAnswer);
r.post("/rank", c.rankCandidates);
r.post("/compare", c.compareCandidates);
r.post("/assessment", c.codingAssessment);
r.post("/skill-gap", c.skillGap);
r.post("/resume-improve", c.resumeImprovement);
r.post("/insights", c.hiringInsights);
r.post("/assistant", c.assistant);
export default r;
