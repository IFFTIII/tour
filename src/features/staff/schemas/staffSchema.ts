
import { z } from "zod";

export const staffSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(150, "Email cannot exceed 150 characters."),

  phone: z
    .string()
    .trim()
    .refine(
      (value) => !value || /^[+()\d\s-]{7,20}$/.test(value),
      "Enter a valid phone number."
    ),

  role: z.enum(["admin", "staff"]),

  password: z.string(),
});

export const createStaffSchema = staffSchema.extend({
  password: z
    .string()
    .min(8, "Password must contain at least 8 characters.")
    .max(100, "Password cannot exceed 100 characters."),
});

export const updateStaffSchema = staffSchema.extend({
  password: z
    .string()
    .refine(
      (value) => !value || value.length >= 8,
      "New password must contain at least 8 characters."
    )
    .refine(
      (value) => value.length <= 100,
      "Password cannot exceed 100 characters."
    ),
});

export type StaffSchemaValues = z.infer<typeof staffSchema>;
export type CreateStaffSchemaValues = z.infer<
  typeof createStaffSchema
>;
export type UpdateStaffSchemaValues = z.infer<
  typeof updateStaffSchema
>;
