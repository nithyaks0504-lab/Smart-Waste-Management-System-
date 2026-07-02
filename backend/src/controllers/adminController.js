import { query } from "../config/db.js";

export async function dashboard(_req, res, next) {
  try {
    const [stats] = await query(`
      SELECT
        (SELECT COUNT(*) FROM users WHERE role = 'USER') AS totalUsers,
        (SELECT COUNT(*) FROM pickup_requests) AS totalPickupRequests,
        (SELECT COUNT(*) FROM pickup_requests WHERE status = 'Pending') AS pendingRequests,
        (SELECT COUNT(*) FROM pickup_requests WHERE status = 'Completed') AS completedRequests
    `);
    res.json({ stats });
  } catch (error) {
    next(error);
  }
}

export async function users(_req, res, next) {
  try {
    const rows = await query(
      "SELECT id, name, email, mobile, role, created_at FROM users ORDER BY created_at DESC"
    );
    res.json({ users: rows });
  } catch (error) {
    next(error);
  }
}

export async function reports(_req, res, next) {
  try {
    const [totals] = await query(`
      SELECT
        COUNT(*) AS total,
        SUM(status = 'Pending') AS pending,
        SUM(status = 'InProgress') AS inProgress,
        SUM(status = 'Completed') AS completed,
        SUM(status = 'Cancelled') AS cancelled
      FROM pickup_requests
    `);
    const byCategory = await query(`
      SELECT wc.name, COUNT(pr.id) AS total
      FROM waste_categories wc
      LEFT JOIN pickup_requests pr ON pr.category_id = wc.id
      GROUP BY wc.id, wc.name
      ORDER BY total DESC
    `);
    res.json({ totals, byCategory });
  } catch (error) {
    next(error);
  }
}
