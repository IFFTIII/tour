
/**
 * Check whether a value is empty.
 */
export function isEmpty(
  value: unknown
): boolean {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim().length === 0;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  return false;
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(value: string): string {
  if (!value) return "";

  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Convert a string into a URL-friendly slug.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Safely extract an error message.
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

/**
 * Generate a random reference identifier.
 * Use a server-generated reference for actual bookings.
 */
export function generateReference(prefix = "TF"): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();

  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Check whether a date is valid.
 */
export function isValidDate(value: string | Date): boolean {
  const date = new Date(value);

  return !Number.isNaN(date.getTime());
}

/**
 * Calculate the number of days between two dates.
 */
export function getDaysBetween(
  startDate: string | Date,
  endDate: string | Date
): number {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime())
  ) {
    return 0;
  }

  const difference = Math.abs(end.getTime() - start.getTime());

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

/**
 * Remove duplicate values from an array.
 */
export function removeDuplicates<T>(items: T[]): T[] {
  return [...new Set(items)];
}

/**
 * Delay execution.
 */
export function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
