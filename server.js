import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js"; // ✅ Use your db.js

import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import courseRoutes from "./routes/courses.js";
import jobRoutes from "./routes/jobs.js";
import paperRoutes from "./routes/papers.js";
import counsellingRoutes from "./routes/counselling.js";
import { errorHandler } from "./middlewares/errorHandler.js";

// Load env variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Handle static uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/papers", paperRoutes);
app.use("/api/counselling", counsellingRoutes);

// Global error handler
app.use(errorHandler);

// Connect MongoDB and start server
const startServer = async () => {
  try {
    await connectDB(); // ✅ Connect using db.js
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Server startup failed:", err.message);
    process.exit(1);
  }
};

startServer();
