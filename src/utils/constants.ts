
import type { BookingStatus } from "../features/bookings/types/booking.types";
import type { UserRole } from "../features/auth/types/auth.types";
import type { PackageCurrency } from "../features/packages/types/package.types";

export const APP_NAME = "TourFlow";

export const APP_DESCRIPTION =
  "Tour Booking Management System";

export const DEFAULT_CURRENCY: PackageCurrency = "PKR";

export const SUPPORTED_CURRENCIES: PackageCurrency[] = [
  "PKR",
  "USD",
  "EUR",
];

export const USER_ROLES: UserRole[] = [
  "admin",
  "staff",
  "customer",
];

export const BOOKING_STATUSES: BookingStatus[] = [
  "pending",
  "approved",
  "rejected",
  "cancelled",
];

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export const MAX_BOOKING_TRAVELLERS = 20;

export const MIN_PASSWORD_LENGTH = 8;

export const MAX_PACKAGE_IMAGE_SIZE = 5 * 1024 * 1024;

export const ACCEPTED_PACKAGE_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const ROUTES = {
  HOME: "/",
  PACKAGES: "/packages",
  LOGIN: "/login",
  SIGNUP: "/signup",
  ADMIN: "/admin",
  ADMIN_PACKAGES: "/admin/packages",
  ADMIN_PACKAGE_CREATE: "/admin/packages/new",
  ADMIN_BOOKINGS: "/admin/bookings",
  ADMIN_STAFF: "/admin/staff",
  FORBIDDEN: "/403",
  NOT_FOUND: "/404",
} as const;

export const QUERY_KEYS = {
  AUTH: ["auth"],
  PACKAGES: ["packages"],
  BOOKINGS: ["bookings"],
  DASHBOARD: ["dashboard"],
  STAFF: ["staff"],
} as const;
