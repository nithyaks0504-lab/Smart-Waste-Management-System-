import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query } from "../config/db.js";
import { httpError } from "../utils/httpError.js";
import { loginSchema, registerSchema, validate } from "../validators/schemas.js";

function signToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || "dev_secret",
    { expiresIn: "7d" }
  );
}

export async function register(req, res, next) {
  try {
    const data = validate(registerSchema, req.body);
    const existing = await query("SELECT id FROM users WHERE email = :email", { email: data.email });
    if (existing.length) throw httpError(409, "Email is already registered.");

    const passwordHash = await bcrypt.hash(data.password, 10);
    const result = await query(
      "INSERT INTO users (name, email, mobile, password_hash) VALUES (:name, :email, :mobile, :passwordHash)",
      { ...data, passwordHash }
    );

    const user = {
      id: result.insertId,
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      role: "USER"
    };

    res.status(201).json({ user, token: signToken(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const data = validate(loginSchema, req.body);
    const email = data.email.trim().toLowerCase();
    const users = await query("SELECT * FROM users WHERE email = :email", { email });
    if (!users.length) throw httpError(401, "Invalid email or password.");

    const user = users[0];
    const ok = await bcrypt.compare(data.password, user.password_hash);
    if (!ok) throw httpError(401, "Invalid email or password.");

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      role: user.role
    };

    res.json({ user: safeUser, token: signToken(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.json({ user: req.user });
}
