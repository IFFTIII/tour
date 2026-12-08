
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

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const bookingApi = axios.create({
  baseURL: `${API_URL}/bookings`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const bookingService = {
  // Get all bookings with optional filters
  async getBookings(
    filters: BookingFilters
  ): Promise<Booking[]> {
    const response = await bookingApi.get<BookingListResponse>(
      "/",
      {
        params: filters,
      }
    );

    return response.data.data;
  },

  // Get a single booking by ID
  async getBooking(id: string): Promise<Booking> {
    const response = await bookingApi.get<BookingResponse>(
      `/${id}`
    );

    return response.data.data;
  },

  // Create a new booking
  async createBooking(
    payload: CreateBookingPayload
  ): Promise<Booking> {
    const response = await bookingApi.post<BookingResponse>(
      "/",
      payload
    );

    return response.data.data;
  },

  // Update booking status
  async updateBookingStatus(
    bookingId: string,
    status: BookingStatus,
    rejectionReason?: string
  ): Promise<Booking> {
    const response = await bookingApi.patch<BookingResponse>(
      `/${bookingId}/status`,
      {
        status,
        ...(rejectionReason
          ? { rejectionReason }
          : {}),
      }
    );

    return response.data.data;
  },

  // Get booking statistics
  async getBookingStats(): Promise<BookingStats> {
    const response = await bookingApi.get<BookingStatsResponse>(
      "/stats"
    );

    return response.data.data;
  },
};

export default bookingService;
