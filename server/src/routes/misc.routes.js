import { Router } from "express";
import * as c from "../controllers/misc.controller.js";
import { authRequired, requireRole } from "../middlewares/auth.middleware.js";

const r = Router();

// companies
r.get("/companies", c.listCompanies);
r.post("/companies", authRequired, requireRole("admin"), c.createCompany);
r.put("/companies/:id", authRequired, requireRole("admin"), c.updateCompany);

// departments
r.get("/departments", c.listDepartments);
r.post("/departments", authRequired, requireRole("admin", "recruiter"), c.createDepartment);

// notifications
r.get("/notifications", authRequired, c.myNotifications);
r.post("/notifications/:id/read", authRequired, c.markNotificationRead);
r.post("/notifications/read-all", authRequired, c.markAllNotificationsRead);

// talent pools
r.get("/talent-pools", authRequired, c.listPools);
r.post("/talent-pools", authRequired, c.createPool);
r.post("/talent-pools/:id/add", authRequired, c.addToPool);

// saved searches
r.get("/saved-searches", authRequired, c.listSavedSearches);
r.post("/saved-searches", authRequired, c.createSavedSearch);
r.delete("/saved-searches/:id", authRequired, c.deleteSavedSearch);

// notes
r.get("/notes", authRequired, c.listNotes);
r.post("/notes", authRequired, c.createNote);

// admin
r.get("/admin/users", authRequired, requireRole("admin"), c.listUsers);
r.get("/admin/activity", authRequired, requireRole("admin"), c.listActivity);
r.get("/admin/audit", authRequired, requireRole("admin"), c.listAudit);

export default r;
