import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { pool, query } from "./config/db.js";

dotenv.config();

const categories = [
  ["Plastic", "Plastic bottles, packaging, and recyclable plastic material"],
  ["Paper", "Newspapers, cartons, office paper, and books"],
  ["Metal", "Cans, scrap metal, and small metal items"],
  ["Glass", "Glass bottles, jars, and safe glass waste"],
  ["Organic", "Food scraps, leaves, and biodegradable waste"],
  ["E-Waste", "Electronic devices, wires, batteries, and accessories"]
];

async function seed() {
  const adminHash = await bcrypt.hash("Admin@123", 10);
  const userHash = await bcrypt.hash("User@123", 10);

  await query(
    `INSERT IGNORE INTO users (name, email, mobile, password_hash, role)
     VALUES ('System Admin', 'admin@smartwaste.com', '9999999999', :adminHash, 'ADMIN')`,
    { adminHash }
  );
  await query(
    `INSERT IGNORE INTO users (name, email, mobile, password_hash, role)
     VALUES ('Demo User', 'user@smartwaste.com', '8888888888', :userHash, 'USER')`,
    { userHash }
  );

  for (const [name, description] of categories) {
    await query(
      "INSERT IGNORE INTO waste_categories (name, description) VALUES (:name, :description)",
      { name, description }
    );
  }

  console.log("Database seeded successfully.");
  await pool.end();
}

seed().catch(async (error) => {
  console.error(error.message);
  await pool.end();
  process.exit(1);
});
