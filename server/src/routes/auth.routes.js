import { Router } from "express";
import * as c from "../controllers/auth.controller.js";
import { authRequired } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerSchema, loginSchema, forgotSchema, resetSchema } from "../validators/schemas.js";

const r = Router();
r.post("/register", validate(registerSchema), c.register);
r.post("/login", validate(loginSchema), c.login);
r.post("/refresh", c.refresh);
r.post("/logout", authRequired, c.logout);
r.get("/me", authRequired, c.me);
r.post("/forgot-password", validate(forgotSchema), c.forgot);
r.post("/reset-password", validate(resetSchema), c.reset);
export default r;
