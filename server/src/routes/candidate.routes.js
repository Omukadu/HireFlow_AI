import { Router } from "express";
import * as c from "../controllers/candidate.controller.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { candidateSchema } from "../validators/schemas.js";

const r = Router();
r.get("/", authRequired, c.listCandidates);
r.get("/:id", authRequired, c.getCandidate);
r.post("/", authRequired, validate(candidateSchema), c.createCandidate);
r.put("/:id", authRequired, c.updateCandidate);
r.delete("/:id", authRequired, requireRole("admin", "recruiter"), c.deleteCandidate);
r.post("/:id/resume", authRequired, upload.single("file"), c.uploadResume);
r.post("/:id/bookmark", authRequired, c.toggleBookmark);
export default r;
