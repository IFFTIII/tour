
import { useQuery } from "@tanstack/react-query";

import bookingService from "../services/bookingService";
import { bookingKeys } from "./useBookings";

import { useAuthContext } from "../../../context/AuthContext";

import type {
  Booking,
  BookingPagination,
} from "../types/booking.types";

import type { BookingListResult } from "../services/bookingService";

export interface MyBookingsFilters {
  page?: number;
  limit?: number;
  sortOrder?: "asc" | "desc";
}

interface UseMyBookingsResult {
  bookings: Booking[];
  pagination: BookingPagination | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
}

export const myBookingKeys = {
  all: [...bookingKeys.all, "mine"] as const,

  list: (
    customerId: string | null,
    filters: MyBookingsFilters
  ) => [...myBookingKeys.all, customerId, filters] as const,
};

function useMyBookings(
  filters: MyBookingsFilters = {}
): UseMyBookingsResult {
  const { user, isAuthenticated, isLoading: isAuthLoading } =
    useAuthContext();

  const customerId =
    isAuthenticated && user?.role === "customer"
      ? user.id
      : null;

  const bookingsQuery = useQuery<BookingListResult, Error>({
    queryKey: myBookingKeys.list(customerId, filters),

    queryFn: () => bookingService.getMyBookings(filters),

    enabled: Boolean(customerId) && !isAuthLoading,

    staleTime: 1000 * 60 * 2,

    retry: 1,
  });

  return {
    bookings: bookingsQuery.data?.bookings ?? [],

    pagination: bookingsQuery.data?.pagination,

    isLoading: isAuthLoading || bookingsQuery.isPending,

    isError: bookingsQuery.isError,

    error: bookingsQuery.error,

    refetch: () => {
      if (customerId) {
        void bookingsQuery.refetch();
      }
    },
  };
}

export default useMyBookings;
