import { Router } from "express";
import * as c from "../controllers/job.controller.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { jobSchema } from "../validators/schemas.js";

const r = Router();
r.get("/", c.listJobs);
r.get("/:id", c.getJob);
r.get("/:id/applications", authRequired, c.jobApplications);
r.post("/", authRequired, requireRole("admin", "recruiter"), validate(jobSchema), c.createJob);
r.put("/:id", authRequired, requireRole("admin", "recruiter"), c.updateJob);
r.delete("/:id", authRequired, requireRole("admin", "recruiter"), c.deleteJob);
export default r;
