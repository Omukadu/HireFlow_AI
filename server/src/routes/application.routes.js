import { Router } from "express";
import * as c from "../controllers/application.controller.js";
import { authRequired } from "../middlewares/auth.middleware.js";

const r = Router();
r.get("/", authRequired, c.listApplications);
r.get("/pipeline", authRequired, c.pipeline);
r.post("/", c.createApplication);
r.post("/:id/stage", authRequired, c.moveStage);
r.post("/:id/timeline", authRequired, c.addTimeline);
export default r;
