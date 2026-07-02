import { z } from "zod";

const emailSchema = z.string().trim().toLowerCase().email().max(160);

export const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: emailSchema,
  mobile: z.string().min(7).max(20),
  password: z.string().min(6).max(80)
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1)
});

export const categorySchema = z.object({
  name: z.string().min(2).max(80),
  description: z.string().max(255).optional().nullable(),
  is_active: z.boolean().optional()
});

export const pickupSchema = z.object({
  full_name: z.string().min(2).max(120),
  mobile: z.string().min(7).max(20),
  address: z.string().min(8).max(255),
  category_id: z.coerce.number().int().positive(),
  approximate_weight: z.coerce.number().positive().max(99999),
  preferred_pickup_date: z.string().min(10).max(10),
  description: z.string().max(1500).optional().nullable()
});

export const statusSchema = z.object({
  status: z.enum(["Pending", "InProgress", "Completed", "Cancelled"])
});

export function validate(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(", ");
    const error = new Error(message);
    error.status = 400;
    throw error;
  }
  return result.data;
}
