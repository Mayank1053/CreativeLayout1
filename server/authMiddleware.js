/**
 * Auth middleware — validates JWT tokens on protected routes.
 * Expects: Authorization: Bearer <jwt-token>
 */
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized — no token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // attach admin info to request
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ error: "Session expired — please log in again" });
    }
    return res.status(403).json({ error: "Forbidden — invalid token" });
  }
}

module.exports = authMiddleware;
