/**
 * Database connection & schema initialization.
 * Uses pg Pool with the Neon PostgreSQL connection string.
 */
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 10, // max connections in pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

/**
 * Initialize database tables if they don't exist.
 * Called once on server start.
 */
async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id            SERIAL PRIMARY KEY,
        title         VARCHAR(255) NOT NULL,
        description   TEXT,
        location      VARCHAR(255),
        category      VARCHAR(100),
        direction     VARCHAR(255),
        vastu         TEXT,
        images        TEXT[] DEFAULT '{}',
        tags          TEXT[] DEFAULT '{}',
        created_at    TIMESTAMP DEFAULT NOW(),
        updated_at    TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS enquiries (
        id            SERIAL PRIMARY KEY,
        name          VARCHAR(255) NOT NULL,
        email         VARCHAR(255) NOT NULL,
        phone         VARCHAR(50),
        message       TEXT NOT NULL,
        handled       BOOLEAN DEFAULT FALSE,
        created_at    TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("✓ Database tables ready");
  } catch (err) {
    console.error("✗ Database init error:", err.message);
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { pool, initDB };
