import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

import { errorHandler, notFound } from "./src/middlewares/error.middleware.js";
import routes from "./src/routes/index.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL?.split(",") ?? "*",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression());
app.use(morgan("dev"));
app.use("/api/", rateLimit({ windowMs: 60_000, max: 300 }));

app.get("/api/health", (_req, res) =>
  res.json({ ok: true, name: "HireFlow AI" })
);
app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
