/**
 * Archicraft Studio — Backend Server
 *
 * Express server with:
 * - PostgreSQL (Neon) database
 * - In-memory caching (node-cache, 5 min TTL)
 * - Nodemailer email notifications
 * - Static file serving for uploads
 * - CORS configured for Vite dev server
 *
 * Start: node server/index.js
 */
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { initDB } = require("./db");
const { verifyEmailTransport } = require("./email");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
    ],
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Static files (uploaded images) ───────────────────
const uploadsDir = path.join(__dirname, "..", "uploads");
app.use("/uploads", express.static(uploadsDir));

// ── API Routes ───────────────────────────────────────
app.use("/api/auth", require("./routes/auth"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/enquiries", require("./routes/enquiries"));

// ── Health check ─────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Global error handler ─────────────────────────────
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

// ── Start server ─────────────────────────────────────
async function start() {
  try {
    // Initialize database tables
    await initDB();

    // Verify email transport
    await verifyEmailTransport();

    app.listen(PORT, () => {
      console.log(`\n✓ Server running on http://localhost:${PORT}`);
      console.log(`  Routes:`);
      console.log(`    POST   /api/auth/login`);
      console.log(`    GET    /api/projects`);
      console.log(`    GET    /api/projects/:id`);
      console.log(`    POST   /api/projects       (admin)`);
      console.log(`    PUT    /api/projects/:id    (admin)`);
      console.log(`    DELETE /api/projects/:id    (admin)`);
      console.log(`    POST   /api/enquiries`);
      console.log(`    GET    /api/enquiries       (admin)`);
      console.log(`    PATCH  /api/enquiries/:id   (admin)`);
      console.log(`    DELETE /api/enquiries/:id   (admin)`);
      console.log(`    GET    /api/health\n`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();
