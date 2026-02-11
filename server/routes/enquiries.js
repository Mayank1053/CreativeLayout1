/**
 * Enquiry routes — contact form submissions + admin management.
 *
 * POST   /api/enquiries       — submit new enquiry (public) + email notification
 * GET    /api/enquiries       — list all (admin, cached 2 min)
 * PATCH  /api/enquiries/:id   — update (mark handled) (admin)
 * DELETE /api/enquiries/:id   — delete (admin)
 */
const express = require("express");
const { pool } = require("../db");
const authMiddleware = require("../authMiddleware");
const { cacheMiddleware, invalidateEnquiryCache } = require("../cache");
const { sendEnquiryNotification } = require("../email");

const router = express.Router();

// ── POST new enquiry (public) ─────────────────────────
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Name, email, and message are required" });
    }

    const { rows } = await pool.query(
      `INSERT INTO enquiries (name, email, phone, message)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, email, phone || null, message],
    );

    invalidateEnquiryCache();

    // Send email notification (non-blocking)
    sendEnquiryNotification(rows[0]);

    res
      .status(201)
      .json({ enquiry: rows[0], message: "Enquiry submitted successfully" });
  } catch (err) {
    console.error("POST /api/enquiries error:", err.message);
    res.status(500).json({ error: "Failed to submit enquiry" });
  }
});

// ── GET all enquiries (admin) ─────────────────────────
router.get("/", authMiddleware, cacheMiddleware(120), async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM enquiries ORDER BY created_at DESC",
    );
    res.json({ enquiries: rows });
  } catch (err) {
    console.error("GET /api/enquiries error:", err.message);
    res.status(500).json({ error: "Failed to fetch enquiries" });
  }
});

// ── PATCH update enquiry (admin) ──────────────────────
router.patch("/:id", authMiddleware, async (req, res) => {
  try {
    const { handled } = req.body;
    const { rows } = await pool.query(
      "UPDATE enquiries SET handled = $1 WHERE id = $2 RETURNING *",
      [handled, req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Enquiry not found" });
    }

    invalidateEnquiryCache();
    res.json({ enquiry: rows[0] });
  } catch (err) {
    console.error("PATCH /api/enquiries/:id error:", err.message);
    res.status(500).json({ error: "Failed to update enquiry" });
  }
});

// ── DELETE enquiry (admin) ────────────────────────────
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "DELETE FROM enquiries WHERE id = $1 RETURNING *",
      [req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Enquiry not found" });
    }

    invalidateEnquiryCache();
    res.json({ message: "Enquiry deleted", enquiry: rows[0] });
  } catch (err) {
    console.error("DELETE /api/enquiries/:id error:", err.message);
    res.status(500).json({ error: "Failed to delete enquiry" });
  }
});

module.exports = router;
