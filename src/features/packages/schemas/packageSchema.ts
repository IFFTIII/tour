
import { z } from "zod";

export const packageSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Package name must be at least 3 characters")
      .max(120, "Package name cannot exceed 120 characters"),

    destination: z
      .string()
      .trim()
      .min(2, "Destination is required")
      .max(120, "Destination cannot exceed 120 characters"),

    shortSummary: z
      .string()
      .trim()
      .min(10, "Summary must be at least 10 characters")
      .max(250, "Summary cannot exceed 250 characters"),

    description: z
      .string()
      .trim()
      .min(20, "Description must be at least 20 characters")
      .max(5000, "Description cannot exceed 5000 characters"),

    price: z
      .number()
      .positive("Price must be greater than zero"),

    currency: z.enum(["PKR", "USD", "EUR"]),

    departureDate: z
      .string()
      .min(1, "Departure date is required"),

    endDate: z
      .string()
      .min(1, "End date is required"),

    capacity: z
      .number()
      .int("Capacity must be a whole number")
      .min(1, "Capacity must be at least 1")
      .max(500, "Capacity cannot exceed 500"),

    image: z
      .custom<File | string | null>(
        (value) =>
          value === null ||
          typeof value === "string" ||
          (typeof File !== "undefined" && value instanceof File),
        "Invalid image file"
      )
      .refine(
        (value) => {
          if (!(typeof File !== "undefined" && value instanceof File)) {
            return true;
          }

          return ["image/jpeg", "image/png", "image/webp"].includes(
            value.type
          );
        },
        "Only JPG, PNG, and WebP images are allowed"
      )
      .refine(
        (value) => {
          if (!(typeof File !== "undefined" && value instanceof File)) {
            return true;
          }

          return value.size <= 5 * 1024 * 1024;
        },
        "Image size cannot exceed 5 MB"
      ),

    itinerary: z
      .array(z.string().trim().min(1, "Itinerary item cannot be empty"))
      .min(1, "At least one itinerary item is required"),

    inclusions: z
      .array(z.string().trim().min(1, "Inclusion cannot be empty")),

    exclusions: z
      .array(z.string().trim().min(1, "Exclusion cannot be empty")),

    isActive: z.boolean(),
  })
  .refine(
    (values) => {
      return new Date(values.endDate) >= new Date(values.departureDate);
    },
    {
      message: "End date must be on or after departure date",
      path: ["endDate"],
    }
  );

export type PackageSchemaValues = z.infer<typeof packageSchema>;
