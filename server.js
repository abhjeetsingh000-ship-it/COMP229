import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection (uses MONGO_URI or MONGODB_URI from env)
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log("Successfully connected to MongoDB database: Portfolio"))
    .catch((err) => console.error("MongoDB connection error:", err));
}

// Health check / API routes go here (keep /api routes ABOVE the React catch-all)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Serve React frontend build in production
const clientBuildPath = path.join(__dirname, "client", "build");
app.use(express.static(clientBuildPath));

// SPA fallback so client-side routes don't 404 on refresh
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});