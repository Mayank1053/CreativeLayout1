/**
 * Project routes — CRUD for portfolio projects.
 *
 * GET    /api/projects       — list all (cached 5 min)
 * GET    /api/projects/:id   — single project (cached 5 min)
 * POST   /api/projects       — create (admin, multipart)
 * PUT    /api/projects/:id   — update (admin, multipart)
 * DELETE /api/projects/:id   — delete (admin)
 */
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { pool } = require("../db");
const authMiddleware = require("../authMiddleware");
const { cacheMiddleware, invalidateProjectCache } = require("../cache");

const router = express.Router();

// ── Multer setup for image uploads ────────────────────
const uploadsDir = path.join(__dirname, "..", "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e6);
    const ext = path.extname(file.originalname);
    cb(null, `project-${unique}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(ext && mime ? null : new Error("Only image files allowed"), ext && mime);
  },
});

// ── Helper: build image URLs ──────────────────────────
function imageUrl(req, filename) {
  return `${req.protocol}://${req.get("host")}/uploads/${filename}`;
}

// ── GET all projects ──────────────────────────────────
router.get("/", cacheMiddleware(300), async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM projects ORDER BY created_at DESC",
    );
    res.json({ projects: rows });
  } catch (err) {
    console.error("GET /api/projects error:", err.message);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// ── GET single project ───────────────────────────────
router.get("/:id", cacheMiddleware(300), async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM projects WHERE id = $1", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ project: rows[0] });
  } catch (err) {
    console.error("GET /api/projects/:id error:", err.message);
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

// ── POST create project (admin) ──────────────────────
router.post(
  "/",
  authMiddleware,
  upload.array("images", 10),
  async (req, res) => {
    try {
      const { title, description, location, category, direction, vastu } =
        req.body;
      const images = (req.files || []).map((f) => imageUrl(req, f.filename));
      const tags = req.body.tags
        ? typeof req.body.tags === "string"
          ? JSON.parse(req.body.tags)
          : req.body.tags
        : [];

      const { rows } = await pool.query(
        `INSERT INTO projects (title, description, location, category, direction, vastu, images, tags)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
        [
          title,
          description,
          location,
          category,
          direction,
          vastu,
          images,
          tags,
        ],
      );

      invalidateProjectCache();
      res.status(201).json({ project: rows[0] });
    } catch (err) {
      console.error("POST /api/projects error:", err.message);
      res.status(500).json({ error: "Failed to create project" });
    }
  },
);

// ── PUT update project (admin) ───────────────────────
router.put(
  "/:id",
  authMiddleware,
  upload.array("images", 10),
  async (req, res) => {
    try {
      const { title, description, location, category, direction, vastu } =
        req.body;

      // If new images uploaded, use them; otherwise keep existing
      let images;
      if (req.files && req.files.length > 0) {
        images = req.files.map((f) => imageUrl(req, f.filename));
      } else {
        // Keep existing images from DB
        const existing = await pool.query(
          "SELECT images FROM projects WHERE id = $1",
          [req.params.id],
        );
        images = existing.rows[0]?.images || [];
      }

      const tags = req.body.tags
        ? typeof req.body.tags === "string"
          ? JSON.parse(req.body.tags)
          : req.body.tags
        : [];

      const { rows } = await pool.query(
        `UPDATE projects
       SET title=$1, description=$2, location=$3, category=$4, direction=$5,
           vastu=$6, images=$7, tags=$8, updated_at=NOW()
       WHERE id=$9
       RETURNING *`,
        [
          title,
          description,
          location,
          category,
          direction,
          vastu,
          images,
          tags,
          req.params.id,
        ],
      );

      if (rows.length === 0) {
        return res.status(404).json({ error: "Project not found" });
      }

      invalidateProjectCache();
      res.json({ project: rows[0] });
    } catch (err) {
      console.error("PUT /api/projects/:id error:", err.message);
      res.status(500).json({ error: "Failed to update project" });
    }
  },
);

// ── DELETE project (admin) ───────────────────────────
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "DELETE FROM projects WHERE id = $1 RETURNING *",
      [req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Clean up uploaded files
    const project = rows[0];
    if (project.images) {
      project.images.forEach((imgUrl) => {
        const filename = imgUrl.split("/uploads/")[1];
        if (filename) {
          const filepath = path.join(uploadsDir, filename);
          fs.unlink(filepath, () => {}); // fire-and-forget
        }
      });
    }

    invalidateProjectCache();
    res.json({ message: "Project deleted", project });
  } catch (err) {
    console.error("DELETE /api/projects/:id error:", err.message);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

module.exports = router;
