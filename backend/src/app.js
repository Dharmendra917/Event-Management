import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import path from "path";
import { config } from "./config/config.js";
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "../src/routes/dashboardRoutes.js"
import eventRoutes from "../src/routes/eventRoutes.js"
import publicRoutes from "../src/routes/publicRoutes.js"

const app = express();

app.use(cors({ origin: config.clientUrl, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (config.nodeEnv === "development") app.use(morgan("dev"));

// Static uploads
app.use("/uploads", express.static(path.resolve(config.uploadDir)));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date() });
});

// auth routes
app.use("/api/auth",authRoutes)

// dashboard routes
app.use("/api/dashboard", dashboardRoutes);

// event routes
app.use("/api/events",eventRoutes)

// public route:
app.use("/api/public", publicRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err?.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: err.issues[0]?.message || "Validation failed",
      issues: err.issues,
    });
  }
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

export default app;