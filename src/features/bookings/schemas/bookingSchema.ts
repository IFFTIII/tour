
import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Full name must be at least 3 characters")
    .max(100, "Full name cannot exceed 100 characters"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(150, "Email cannot exceed 150 characters"),

  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number cannot exceed 20 characters")
    .regex(
      /^[+]?[\d\s()-]+$/,
      "Please enter a valid phone number"
    ),

  travellers: z
    .number()
    .int("Number of travellers must be a whole number")
    .min(1, "At least one traveller is required")
    .max(20, "Maximum 20 travellers are allowed"),

  specialRequests: z
    .string()
    .trim()
    .max(1000, "Special requests cannot exceed 1000 characters"),

  acceptedTerms: z
    .boolean()
    .refine(
      (accepted) => accepted,
      "You must accept the terms and conditions"
    ),
});

export type BookingSchemaValues = z.infer<typeof bookingSchema>;
