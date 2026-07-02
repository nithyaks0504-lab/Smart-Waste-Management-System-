import { Router } from "express";
import { listPublicCategories } from "../controllers/categoryController.js";
import { requireAuth } from "../middleware/auth.js";

export const categoryRoutes = Router();

categoryRoutes.get("/", requireAuth, listPublicCategories);
