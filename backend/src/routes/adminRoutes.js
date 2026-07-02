import { Router } from "express";
import { dashboard, reports, users } from "../controllers/adminController.js";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory
} from "../controllers/categoryController.js";
import {
  allPickups,
  deletePickup,
  pickupDetails,
  updateStatus
} from "../controllers/pickupController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

export const adminRoutes = Router();

adminRoutes.use(requireAuth, requireAdmin);
adminRoutes.get("/dashboard", dashboard);
adminRoutes.get("/users", users);
adminRoutes.get("/reports", reports);
adminRoutes.get("/categories", listCategories);
adminRoutes.post("/categories", createCategory);
adminRoutes.put("/categories/:id", updateCategory);
adminRoutes.delete("/categories/:id", deleteCategory);
adminRoutes.get("/pickups", allPickups);
adminRoutes.get("/pickups/:id", pickupDetails);
adminRoutes.put("/pickups/:id/status", updateStatus);
adminRoutes.delete("/pickups/:id", deletePickup);
