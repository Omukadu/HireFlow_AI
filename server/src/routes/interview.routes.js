import { Router } from "express";
import * as c from "../controllers/interview.controller.js";
import { authRequired } from "../middlewares/auth.middleware.js";

const r = Router();
r.get("/", authRequired, c.listInterviews);
r.get("/:id", authRequired, c.getInterview);
r.post("/", authRequired, c.scheduleInterview);
r.post("/:id/feedback", authRequired, c.submitFeedback);
export default r;
