import { query } from "../config/db.js";
import { categorySchema, validate } from "../validators/schemas.js";

export async function listPublicCategories(_req, res, next) {
  try {
    const categories = await query(
      "SELECT id, name, description FROM waste_categories WHERE is_active = TRUE ORDER BY name"
    );
    res.json({ categories });
  } catch (error) {
    next(error);
  }
}

export async function listCategories(_req, res, next) {
  try {
    const categories = await query("SELECT * FROM waste_categories ORDER BY created_at DESC");
    res.json({ categories });
  } catch (error) {
    next(error);
  }
}

export async function createCategory(req, res, next) {
  try {
    const data = validate(categorySchema, req.body);
    const result = await query(
      "INSERT INTO waste_categories (name, description, is_active) VALUES (:name, :description, :is_active)",
      { name: data.name, description: data.description || null, is_active: data.is_active ?? true }
    );
    res.status(201).json({ id: result.insertId, ...data });
  } catch (error) {
    next(error);
  }
}

export async function updateCategory(req, res, next) {
  try {
    const data = validate(categorySchema, req.body);
    await query(
      "UPDATE waste_categories SET name = :name, description = :description, is_active = :is_active WHERE id = :id",
      {
        id: req.params.id,
        name: data.name,
        description: data.description || null,
        is_active: data.is_active ?? true
      }
    );
    res.json({ message: "Category updated successfully." });
  } catch (error) {
    next(error);
  }
}

export async function deleteCategory(req, res, next) {
  try {
    await query("DELETE FROM waste_categories WHERE id = :id", { id: req.params.id });
    res.json({ message: "Category deleted successfully." });
  } catch (error) {
    next(error);
  }
}
