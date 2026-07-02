import { query } from "../config/db.js";
import { pickupSchema, statusSchema, validate } from "../validators/schemas.js";

const requestSelect = `
  SELECT pr.id, pr.full_name, pr.mobile, pr.address, pr.approximate_weight,
         pr.preferred_pickup_date, pr.description, pr.status, pr.created_at,
         wc.name AS category_name, u.name AS user_name, u.email AS user_email
  FROM pickup_requests pr
  JOIN waste_categories wc ON wc.id = pr.category_id
  JOIN users u ON u.id = pr.user_id
`;

export async function createPickup(req, res, next) {
  try {
    const data = validate(pickupSchema, req.body);
    const result = await query(
      `INSERT INTO pickup_requests
       (user_id, full_name, mobile, address, category_id, approximate_weight, preferred_pickup_date, description)
       VALUES (:user_id, :full_name, :mobile, :address, :category_id, :approximate_weight, :preferred_pickup_date, :description)`,
      { ...data, user_id: req.user.id, description: data.description || null }
    );
    res.status(201).json({ id: result.insertId, message: "Pickup request submitted successfully." });
  } catch (error) {
    next(error);
  }
}

export async function myPickups(req, res, next) {
  try {
    const requests = await query(
      `${requestSelect} WHERE pr.user_id = :userId ORDER BY pr.created_at DESC`,
      { userId: req.user.id }
    );
    res.json({ requests });
  } catch (error) {
    next(error);
  }
}

export async function userDashboard(req, res, next) {
  try {
    const rows = await query(
      `SELECT
        COUNT(*) AS total,
        SUM(status = 'Pending') AS pending,
        SUM(status = 'Completed') AS completed
       FROM pickup_requests WHERE user_id = :userId`,
      { userId: req.user.id }
    );
    res.json({
      stats: {
        total: Number(rows[0].total || 0),
        pending: Number(rows[0].pending || 0),
        completed: Number(rows[0].completed || 0)
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function allPickups(_req, res, next) {
  try {
    const requests = await query(`${requestSelect} ORDER BY pr.created_at DESC`);
    res.json({ requests });
  } catch (error) {
    next(error);
  }
}

export async function pickupDetails(req, res, next) {
  try {
    const rows = await query(`${requestSelect} WHERE pr.id = :id`, { id: req.params.id });
    res.json({ request: rows[0] || null });
  } catch (error) {
    next(error);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const { status } = validate(statusSchema, req.body);
    await query("UPDATE pickup_requests SET status = :status WHERE id = :id", {
      status,
      id: req.params.id
    });
    res.json({ message: "Request status updated successfully." });
  } catch (error) {
    next(error);
  }
}

export async function deletePickup(req, res, next) {
  try {
    await query("DELETE FROM pickup_requests WHERE id = :id", { id: req.params.id });
    res.json({ message: "Pickup request deleted successfully." });
  } catch (error) {
    next(error);
  }
}
