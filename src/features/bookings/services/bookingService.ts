
import axios from "axios";

import type {
  Booking,
  BookingFilters,
  BookingListResponse,
  BookingResponse,
  BookingStatus,
  CreateBookingPayload,
  BookingStatsResponse,
  BookingStats,
} from "../types/booking.types";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api"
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

// Build clean query parameters for the backend.
const buildBookingParams = (
  filters: BookingFilters
): Record<string, string> => {
  const params: Record<string, string> = {};

  // Search filter.
  const search = filters.search?.trim();

  if (search) {
    params.search = search;
  }

  // Status filter.
  const status = String(filters.status ?? "")
    .trim()
    .toLowerCase();

  if (
    status === "pending" ||
    status === "approved" ||
    status === "rejected"
  ) {
    params.status = status;
  }

  // Start date.
  const startDate = filters.startDate?.trim();

  if (
    startDate &&
    !Number.isNaN(Date.parse(startDate))
  ) {
    params.startDate = startDate;
  }

  // End date.
  const endDate = filters.endDate?.trim();

  if (
    endDate &&
    !Number.isNaN(Date.parse(endDate))
  ) {
    params.endDate = endDate;
  }

  return params;
};

const bookingService = {
  // Get all bookings with optional filters.
  async getBookings(
    filters: BookingFilters
  ): Promise<Booking[]> {
    const params = buildBookingParams(filters);

    const response = await bookingApi.get<BookingListResponse>(
      "/",
      {
        params,
      }
    );

    return response.data.data;
  },

  // Get a single booking by ID.
  async getBooking(id: string): Promise<Booking> {
    const response = await bookingApi.get<BookingResponse>(
      `/${id}`
    );

    return response.data.data;
  },

  // Create a new booking.
  async createBooking(
    payload: CreateBookingPayload
  ): Promise<Booking> {
    const response = await bookingApi.post<BookingResponse>(
      "/",
      payload
    );

    return response.data.data;
  },

  // Update booking status.
  async updateBookingStatus(
    bookingId: string,
    status: BookingStatus,
    rejectionReason?: string
  ): Promise<Booking> {
    const response = await bookingApi.patch<BookingResponse>(
      `/${bookingId}/status`,
      {
        status: String(status).toLowerCase(),
        ...(rejectionReason?.trim()
          ? { rejectionReason: rejectionReason.trim() }
          : {}),
      }
    );

    return response.data.data;
  },

  // Get booking statistics.
  async getBookingStats(): Promise<BookingStats> {
    const response = await bookingApi.get<BookingStatsResponse>(
      "/stats"
    );

    return response.data.data;
  },
};

export default bookingService;
