import jwt from "jsonwebtoken";
import { query } from "../config/db.js";
import { httpError } from "../utils/httpError.js";

export async function requireAuth(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) throw httpError(401, "Authentication token is required.");

    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
    const users = await query(
      "SELECT id, name, email, mobile, role, created_at FROM users WHERE id = :id",
      { id: payload.id }
    );

    if (!users.length) throw httpError(401, "User no longer exists.");
    req.user = users[0];
    next();
  } catch (error) {
    next(error.status ? error : httpError(401, "Invalid or expired token."));
  }
}

export function requireAdmin(req, _res, next) {
  if (req.user?.role !== "ADMIN") {
    next(httpError(403, "Admin access is required."));
    return;
  }
  next();
}
