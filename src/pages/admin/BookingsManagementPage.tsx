
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import ErrorState from "../../components/feedback/ErrorState";
import bookingService from "../../features/bookings/services/bookingService";

import type {
  Booking,
  BookingFilters,
  BookingStatus,
} from "../../features/bookings/types/booking.types";

type StatusFilter = "all" | BookingStatus;

interface UpdateBookingVariables {
  bookingId: string;
  status: "approved" | "rejected";
}

function BookingsManagementPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const filters = useMemo<BookingFilters>(
    () => ({
      search: search.trim(),
      status: statusFilter === "all" ? "" : statusFilter,
      startDate: "",
      endDate: "",
    }),
    [search, statusFilter]
  );

  const {
    data: bookings = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<Booking[]>({
    queryKey: ["bookings", "list", filters],
    queryFn: () => bookingService.getBookings(filters),
    staleTime: 0,
    retry: 1,
  });

  const statusMutation = useMutation<
    Booking,
    Error,
    UpdateBookingVariables
  >({
    mutationFn: ({ bookingId, status }) =>
      bookingService.updateBookingStatus(bookingId, status),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["booking-stats"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["bookingStats"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  const getBookingId = (booking: Booking): string => {
    return booking.id || "";
  };

  const isPendingBooking = (booking: Booking): boolean => {
    return String(booking.status).toLowerCase() === "pending";
  };

  const getStatusClass = (status: string): string => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      case "pending":
        return "bg-amber-100 text-amber-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const handleViewBooking = (booking: Booking) => {
    const bookingId = getBookingId(booking);

    if (!bookingId) {
      console.error("Booking ID is missing.");
      return;
    }

    navigate(`/admin/bookings/${bookingId}`);
  };

  const handleStatusUpdate = (
    booking: Booking,
    status: "approved" | "rejected"
  ) => {
    const bookingId = getBookingId(booking);

    if (!bookingId || !isPendingBooking(booking)) {
      return;
    }

    const confirmed = window.confirm(
      status === "approved"
        ? `Are you sure you want to approve booking ${booking.reference}?`
        : `Are you sure you want to reject booking ${booking.reference}?`
    );

    if (!confirmed) return;

    statusMutation.mutate({
      bookingId,
      status,
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
          <div className="mt-2 h-4 w-80 animate-pulse rounded bg-slate-100" />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="h-11 animate-pulse rounded-lg bg-slate-100" />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="mb-4 h-14 animate-pulse rounded-lg bg-slate-100 last:mb-0"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Unable to load bookings"
        description="Something went wrong while loading booking requests."
        retry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Booking Management
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review, approve, and manage customer booking requests.
        </p>
      </div>

      {statusMutation.isError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {statusMutation.error.message ||
            "Unable to update booking status. Please try again."}
        </div>
      )}

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <div className="flex-1">
          <label
            htmlFor="booking-search"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Search bookings
          </label>

          <input
            id="booking-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by reference, customer name..."
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="w-full sm:w-52">
          <label
            htmlFor="booking-status"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Booking status
          </label>

          <select
            id="booking-status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as StatusFilter)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All bookings</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">
            Booking Requests
          </h2>

          <span className="text-sm text-slate-500">
            {bookings.length} bookings
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <h3 className="font-semibold text-slate-900">
              No bookings found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              No booking requests match your current filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-250 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Reference</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Contact</th>
                  <th className="px-5 py-4 font-semibold">Travellers</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {bookings.map((booking, index) => {
                  const bookingId = getBookingId(booking);
                  const isUpdating =
                    statusMutation.isPending &&
                    statusMutation.variables?.bookingId === bookingId;

                  const isPending = isPendingBooking(booking);

                  return (
                    <tr
                      key={bookingId || booking.reference || index}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-900">
                        {booking.reference}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {booking.fullName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {booking.email}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {booking.phone}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {booking.travellers}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(
                            String(booking.status)
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {isPending && (
                            <>
                              <button
                                type="button"
                                disabled={
                                  statusMutation.isPending || !bookingId
                                }
                                onClick={() =>
                                  handleStatusUpdate(booking, "approved")
                                }
                                className="whitespace-nowrap rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {isUpdating &&
                                statusMutation.variables?.status === "approved"
                                  ? "Approving..."
                                  : "Approve"}
                              </button>

                              <button
                                type="button"
                                disabled={
                                  statusMutation.isPending || !bookingId
                                }
                                onClick={() =>
                                  handleStatusUpdate(booking, "rejected")
                                }
                                className="whitespace-nowrap rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {isUpdating &&
                                statusMutation.variables?.status === "rejected"
                                  ? "Rejecting..."
                                  : "Reject"}
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => handleViewBooking(booking)}
                            className="whitespace-nowrap rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-800"
                          >
                            View Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingsManagementPage;
