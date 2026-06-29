import { Router } from "express";
import * as c from "../controllers/analytics.controller.js";
import { authRequired } from "../middlewares/auth.middleware.js";

const r = Router();
r.get("/dashboard", authRequired, c.dashboard);
r.get("/funnel", authRequired, c.hiringFunnel);
r.get("/time-to-hire", authRequired, c.timeToHire);
r.get("/sources", authRequired, c.sourceBreakdown);
export default r;
