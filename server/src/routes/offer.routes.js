import { Router } from "express";
import * as c from "../controllers/offer.controller.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";

const r = Router();
r.get("/", authRequired, c.listOffers);
r.post("/", authRequired, requireRole("admin", "recruiter"), c.createOffer);
r.put("/:id", authRequired, requireRole("admin", "recruiter"), c.updateOffer);
r.post("/:id/respond", c.respondOffer);
export default r;
