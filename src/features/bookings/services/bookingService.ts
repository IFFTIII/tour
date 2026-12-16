
import axios from "axios";

import type {
  Booking,
  BookingFilters,
  BookingStatus,
  CreateBookingPayload,
  BookingStats,
} from "../types/booking.types";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const bookingApi = axios.create({
  baseURL: `${API_URL}/bookings`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface RawPackageReference {
  _id?: string;
  id?: string;
  name?: string;
}

interface RawDepartureReference {
  _id?: string;
  id?: string;
  departureDate?: string;
  endDate?: string;
}

type RawBooking = Omit<
  Booking,
  | "id"
  | "packageId"
  | "packageTitle"
  | "departureId"
  | "departureDate"
  | "endDate"
  | "status"
> & {
  _id?: string;
  id?: string;
  packageId: string | RawPackageReference;
  packageTitle?: string;
  departureId: string | RawDepartureReference;
  departureDate?: string;
  endDate?: string;
  status: string;
};

function getReferenceId(
  reference: string | { _id?: string; id?: string }
): string {
  if (typeof reference === "string") {
    return reference;
  }

  return reference.id || reference._id || "";
}

function normalizeStatus(status: string): BookingStatus {
  const normalized = status.toLowerCase();

  if (
    normalized === "pending" ||
    normalized === "approved" ||
    normalized === "rejected" ||
    normalized === "cancelled"
  ) {
    return normalized;
  }

  throw new Error(
    `Unsupported booking status received: ${status}`
  );
}

function normalizeBooking(rawBooking: RawBooking): Booking {
  const packageReference = rawBooking.packageId;
  const departureReference = rawBooking.departureId;

  const packageId = getReferenceId(packageReference);
  const departureId = getReferenceId(departureReference);

  const packageTitle =
    typeof packageReference === "string"
      ? rawBooking.packageTitle || "Package unavailable"
      : packageReference.name ||
        rawBooking.packageTitle ||
        "Package unavailable";

  const departureDate =
    typeof departureReference === "string"
      ? rawBooking.departureDate || ""
      : departureReference.departureDate ||
        rawBooking.departureDate ||
        "";

  const endDate =
    typeof departureReference === "string"
      ? rawBooking.endDate
      : departureReference.endDate || rawBooking.endDate;

  const id = rawBooking.id || rawBooking._id;

  if (!id) {
    throw new Error(
      "Booking response is missing its database ID."
    );
  }

  if (!packageId || !departureId) {
    throw new Error(
      `Booking ${id} is missing its package or departure reference.`
    );
  }

  return {
    ...rawBooking,
    id,
    packageId,
    packageTitle,
    departureId,
    departureDate,
    ...(endDate ? { endDate } : {}),
    status: normalizeStatus(rawBooking.status),
  };
}

const buildBookingParams = (
  filters: BookingFilters
): Record<string, string> => {
  const params: Record<string, string> = {};

  const search = filters.search?.trim();

  if (search) {
    params.search = search;
  }

  const status = String(filters.status ?? "")
    .trim()
    .toLowerCase();

  if (
    ["pending", "approved", "rejected", "cancelled"].includes(
      status
    )
  ) {
    params.status = status;
  }

  const startDate = filters.startDate?.trim();

  if (startDate && !Number.isNaN(Date.parse(startDate))) {
    params.startDate = startDate;
  }

  const endDate = filters.endDate?.trim();

  if (endDate && !Number.isNaN(Date.parse(endDate))) {
    params.endDate = endDate;
  }

  return params;
};

const bookingService = {
  // Get all bookings with optional filters.
  async getBookings(filters: BookingFilters): Promise<Booking[]> {
    const response = await bookingApi.get<
      ApiResponse<RawBooking[]>
    >("/", {
      params: buildBookingParams(filters),
    });

    return response.data.data.map(normalizeBooking);
  },

  // Get one booking by its database ID.
  async getBooking(id: string): Promise<Booking> {
    const response = await bookingApi.get<
      ApiResponse<RawBooking>
    >(`/${encodeURIComponent(id)}`);

    return normalizeBooking(response.data.data);
  },

  // Submit a new public booking request.
  async createBooking(
    payload: CreateBookingPayload
  ): Promise<Booking> {
    const response = await bookingApi.post<
      ApiResponse<RawBooking>
    >("/", payload);

    return normalizeBooking(response.data.data);
  },

  // Approve or reject a booking.
  async updateBookingStatus(
    bookingId: string,
    status: "approved" | "rejected",
    rejectionReason?: string
  ): Promise<Booking> {
    const response = await bookingApi.patch<
      ApiResponse<RawBooking>
    >(
      `/${encodeURIComponent(bookingId)}/status`,
      {
        status,
        ...(rejectionReason?.trim()
          ? { rejectionReason: rejectionReason.trim() }
          : {}),
      }
    );

    return normalizeBooking(response.data.data);
  },

  // Cancel a pending or approved booking.
  async cancelBooking(
    bookingId: string,
    cancellationReason: string
  ): Promise<Booking> {
    const trimmedReason = cancellationReason.trim();

    if (trimmedReason.length < 3) {
      throw new Error(
        "Cancellation reason must contain at least 3 characters."
      );
    }

    if (trimmedReason.length > 1000) {
      throw new Error(
        "Cancellation reason cannot exceed 1000 characters."
      );
    }

    const response = await bookingApi.patch<
      ApiResponse<RawBooking>
    >(
      `/${encodeURIComponent(bookingId)}/cancel`,
      {
        cancellationReason: trimmedReason,
      }
    );

    return normalizeBooking(response.data.data);
  },

  // Get booking statistics.
  async getBookingStats(): Promise<BookingStats> {
    const response = await bookingApi.get<
      ApiResponse<BookingStats>
    >("/stats");

    return response.data.data;
  },
};

export default bookingService;
