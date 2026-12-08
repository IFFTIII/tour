
import type { PackageCurrency } from "../features/packages/types/package.types";

/**
 * Format a monetary amount.
 */
export function formatCurrency(
  amount: number,
  currency: PackageCurrency = "PKR"
): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a date into a readable format.
 */
export function formatDate(
  value: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options,
  }).format(date);
}

/**
 * Format a date with time.
 */
export function formatDateTime(
  value: string | Date
): string {
  return formatDate(value, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Format a number with thousand separators.
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-PK").format(value);
}

/**
 * Format a percentage.
 */
export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

/**
 * Format a person's name.
 */
export function formatName(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .map((part) =>
      part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
    )
    .join(" ");
}

/**
 * Format a phone number for display.
 */
export function formatPhone(value: string): string {
  return value.replace(/[^\d+]/g, "");
}

/**
 * Format a duration in days.
 */
export function formatDuration(days: number): string {
  if (days <= 0) return "0 Days";

  if (days === 1) return "1 Day";

  return `${days} Days`;
}
