import { Router } from "express";
import { createPickup, myPickups, userDashboard } from "../controllers/pickupController.js";
import { requireAuth } from "../middleware/auth.js";

export const pickupRoutes = Router();

pickupRoutes.use(requireAuth);
pickupRoutes.get("/dashboard", userDashboard);
pickupRoutes.get("/my", myPickups);
pickupRoutes.post("/", createPickup);
