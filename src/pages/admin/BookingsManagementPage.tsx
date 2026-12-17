
import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import ErrorState from "../../components/feedback/ErrorState";
import RejectBookingDialog from "../../features/bookings/components/RejectBookingDialog";
import bookingService from "../../features/bookings/services/bookingService";

import type {
  Booking,
  BookingFilters,
  BookingStatus,
} from "../../features/bookings/types/booking.types";

type StatusFilter = "all" | BookingStatus;
type SortOrder = "asc" | "desc";

interface UpdateBookingVariables {
  bookingId: string;
  status: "approved" | "rejected";
  rejectionReason?: string;
}

interface CancelBookingVariables {
  bookingId: string;
  cancellationReason: string;
}

const PAGE_SIZE = 10;

function BookingsManagementPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [departureStartDate, setDepartureStartDate] = useState("");
  const [departureEndDate, setDepartureEndDate] = useState("");

  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [page, setPage] = useState(1);

  const [rejectingBooking, setRejectingBooking] =
    useState<Booking | null>(null);

  const [cancellingBooking, setCancellingBooking] =
    useState<Booking | null>(null);

  const [cancellationReason, setCancellationReason] = useState("");
  const [cancellationError, setCancellationError] = useState("");

  const filters = useMemo<BookingFilters>(
    () => ({
      search: search.trim(),
      status: statusFilter === "all" ? "" : statusFilter,
      startDate,
      endDate,
      departureStartDate,
      departureEndDate,
      page,
      limit: PAGE_SIZE,
      sortOrder,
    }),
    [
      search,
      statusFilter,
      startDate,
      endDate,
      departureStartDate,
      departureEndDate,
      page,
      sortOrder,
    ]
  );

  const {
    data: bookingResult,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["bookings", "list", filters],
    queryFn: () => bookingService.getBookings(filters),
    staleTime: 0,
    retry: 1,
  });

  const bookings = bookingResult?.bookings ?? [];
  const pagination = bookingResult?.pagination;

  const totalBookings = pagination?.total ?? bookings.length;
  const totalPages = Math.max(pagination?.totalPages ?? 0, 1);
  const currentPage = pagination?.page ?? page;

  const invalidateBookingData = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["booking-stats"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["bookingStats"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      }),
    ]);
  };

  const statusMutation = useMutation<
    Booking,
    Error,
    UpdateBookingVariables
  >({
    mutationFn: ({ bookingId, status, rejectionReason }) =>
      bookingService.updateBookingStatus(
        bookingId,
        status,
        rejectionReason
      ),

    onSuccess: async (updatedBooking) => {
      if (updatedBooking.status === "rejected") {
        setRejectingBooking(null);
      }

      await invalidateBookingData();
    },
  });

  const cancelMutation = useMutation<
    Booking,
    Error,
    CancelBookingVariables
  >({
    mutationFn: ({ bookingId, cancellationReason }) =>
      bookingService.cancelBooking(
        bookingId,
        cancellationReason
      ),

    onSuccess: async () => {
      setCancellingBooking(null);
      setCancellationReason("");
      setCancellationError("");

      await invalidateBookingData();
    },
  });

  const getBookingId = (booking: Booking): string => {
    return booking.id || "";
  };

  const isPendingBooking = (booking: Booking): boolean => {
    return String(booking.status).toLowerCase() === "pending";
  };

  const isAffectedByDepartureCancellation = (
    booking: Booking
  ): boolean => {
    return booking.departureCancellation?.required === true;
  };

  const canCancelBooking = (booking: Booking): boolean => {
    return (
      booking.status === "pending" ||
      booking.status === "approved"
    );
  };

  const getStatusClass = (status: string): string => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      case "pending":
        return "bg-amber-100 text-amber-700";

      case "cancelled":
        return "bg-slate-200 text-slate-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getNotificationStatusLabel = (
    status?: "pending" | "sent" | "failed"
  ): string => {
    switch (status) {
      case "sent":
        return "Sent";

      case "failed":
        return "Failed";

      case "pending":
      default:
        return "Pending";
    }
  };

  const getNotificationStatusClass = (
    status?: "pending" | "sent" | "failed"
  ): string => {
    switch (status) {
      case "sent":
        return "bg-green-100 text-green-700";

      case "failed":
        return "bg-red-100 text-red-700";

      case "pending":
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const formatDate = (date: string): string => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString();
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

    if (
      status === "approved" &&
      isAffectedByDepartureCancellation(booking)
    ) {
      return;
    }

    if (status === "rejected") {
      setRejectingBooking(booking);
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to approve booking ${booking.reference}?`
    );

    if (!confirmed) return;

    statusMutation.mutate({
      bookingId,
      status: "approved",
    });
  };

  const handleRejectBooking = (reason: string) => {
    if (
      !rejectingBooking ||
      !isPendingBooking(rejectingBooking)
    ) {
      return;
    }

    const bookingId = getBookingId(rejectingBooking);
    const rejectionReason = reason.trim();

    if (!bookingId || !rejectionReason) {
      return;
    }

    statusMutation.mutate({
      bookingId,
      status: "rejected",
      rejectionReason,
    });
  };

  const handleOpenCancellation = (booking: Booking) => {
    if (!canCancelBooking(booking) || !getBookingId(booking)) {
      return;
    }

    setCancellationReason("");
    setCancellationError("");
    cancelMutation.reset();
    setCancellingBooking(booking);
  };

  const handleCloseCancellation = () => {
    if (cancelMutation.isPending) {
      return;
    }

    setCancellingBooking(null);
    setCancellationReason("");
    setCancellationError("");
    cancelMutation.reset();
  };

  const handleCancelBooking = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!cancellingBooking) {
      return;
    }

    const bookingId = getBookingId(cancellingBooking);
    const reason = cancellationReason.trim();

    if (!bookingId) {
      setCancellationError("Booking ID is missing.");
      return;
    }

    if (reason.length < 3) {
      setCancellationError(
        "Please provide a cancellation reason of at least 3 characters."
      );
      return;
    }

    if (reason.length > 1000) {
      setCancellationError(
        "Cancellation reason cannot exceed 1000 characters."
      );
      return;
    }

    setCancellationError("");

    cancelMutation.mutate({
      bookingId,
      cancellationReason: reason,
    });
  };

  const handleClearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setStartDate("");
    setEndDate("");
    setDepartureStartDate("");
    setDepartureEndDate("");
    setSortOrder("desc");
    setPage(1);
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
              className="mb-4 h-14 rounded-lg bg-slate-100 last:mb-0"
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
          Review, approve, cancel, and manage customer booking requests.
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

      {cancelMutation.isError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {cancelMutation.error.message ||
            "Unable to cancel this booking. Please try again."}
        </div>
      )}

      {/* Booking filters */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div>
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
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Reference, customer name, or email..."
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="booking-status"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Booking status
            </label>

            <select
              id="booking-status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as StatusFilter);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All bookings</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="booking-start-date"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Booking date from
            </label>

            <input
              id="booking-start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => {
                setStartDate(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="booking-end-date"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Booking date to
            </label>

            <input
              id="booking-end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => {
                setEndDate(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="departure-start-date"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Departure date from
            </label>

            <input
              id="departure-start-date"
              type="date"
              value={departureStartDate}
              max={departureEndDate || undefined}
              onChange={(event) => {
                setDepartureStartDate(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="departure-end-date"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Departure date to
            </label>

            <input
              id="departure-end-date"
              type="date"
              value={departureEndDate}
              min={departureStartDate || undefined}
              onChange={(event) => {
                setDepartureEndDate(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:w-52">
            <label
              htmlFor="booking-sort"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Sort by booking date
            </label>

            <select
              id="booking-sort"
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value as SortOrder);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Clear filters
          </button>
        </div>
      </div>

      {/* Booking list */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-900">
            Booking Requests
          </h2>

          <span className="text-sm text-slate-500">
            {totalBookings} total bookings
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
            <table className="w-full min-w-275 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Reference</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Contact</th>
                  <th className="px-5 py-4 font-semibold">Travellers</th>
                  <th className="px-5 py-4 font-semibold">Booking date</th>
                  <th className="px-5 py-4 font-semibold">Departure</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">
                    Departure handling
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Customer notification
                  </th>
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

                  const isCancelling =
                    cancelMutation.isPending &&
                    cancelMutation.variables?.bookingId === bookingId;

                  const isPending = isPendingBooking(booking);
                  const isCancellable = canCancelBooking(booking);
                  const isAffected =
                    isAffectedByDepartureCancellation(booking);

                  const isBusy =
                    statusMutation.isPending ||
                    cancelMutation.isPending;

                  const cancellation = booking.departureCancellation;

                  return (
                    <tr
                      key={bookingId || booking.reference || index}
                      className={`transition hover:bg-slate-50 ${
                        isAffected ? "bg-amber-50/40" : ""
                      }`}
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

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {formatDate(booking.createdAt)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {formatDate(booking.departureDate)}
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
                        {cancellation ? (
                          <div className="space-y-1">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                cancellation.required
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-green-100 text-green-700"
                              }`}
                            >
                              {cancellation.required
                                ? "Handling required"
                                : "Handled"}
                            </span>

                            {cancellation.reason && (
                              <p
                                className="max-w-48 truncate text-xs text-slate-500"
                                title={cancellation.reason}
                              >
                                {cancellation.reason}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            —
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {cancellation ? (
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getNotificationStatusClass(
                              cancellation.notificationStatus
                            )}`}
                          >
                            {getNotificationStatusLabel(
                              cancellation.notificationStatus
                            )}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            —
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {isPending && (
                            <>
                              <button
                                type="button"
                                disabled={
                                  isBusy ||
                                  !bookingId ||
                                  isAffected
                                }
                                title={
                                  isAffected
                                    ? "Cannot approve: departure has been cancelled."
                                    : undefined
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
                                disabled={isBusy || !bookingId}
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

                          {isCancellable && (
                            <button
                              type="button"
                              disabled={isBusy || !bookingId}
                              onClick={() =>
                                handleOpenCancellation(booking)
                              }
                              className="whitespace-nowrap rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isCancelling ? "Cancelling..." : "Cancel"}
                            </button>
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

        {/* Pagination */}
        {totalBookings > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Showing page {currentPage} of {totalPages}
              {" · "}
              {totalBookings} bookings
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() =>
                  setPage((previous) => Math.max(previous - 1, 1))
                }
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="min-w-16 text-center text-sm font-medium text-slate-700">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setPage((previous) =>
                    Math.min(previous + 1, totalPages)
                  )
                }
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <RejectBookingDialog
        open={Boolean(rejectingBooking)}
        bookingReference={rejectingBooking?.reference || ""}
        loading={statusMutation.isPending}
        onConfirm={handleRejectBooking}
        onCancel={() => setRejectingBooking(null)}
      />

      {cancellingBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-title"
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <h2
              id="cancel-booking-title"
              className="text-lg font-bold text-slate-900"
            >
              Cancel booking
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              You are cancelling booking{" "}
              <span className="font-semibold text-slate-900">
                {cancellingBooking.reference}
              </span>
              . This action cannot be undone.
            </p>

            <form
              onSubmit={handleCancelBooking}
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor="cancellation-reason"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Cancellation reason
                </label>

                <textarea
                  id="cancellation-reason"
                  value={cancellationReason}
                  onChange={(event) => {
                    setCancellationReason(event.target.value);
                    setCancellationError("");
                  }}
                  rows={4}
                  maxLength={1000}
                  required
                  disabled={cancelMutation.isPending}
                  placeholder="Explain why this booking is being cancelled..."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {cancellationReason.length}/1000
                </p>
              </div>

              {cancellationError && (
                <p
                  role="alert"
                  className="text-sm text-red-600"
                >
                  {cancellationError}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  disabled={cancelMutation.isPending}
                  onClick={handleCloseCancellation}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Keep booking
                </button>

                <button
                  type="submit"
                  disabled={
                    cancelMutation.isPending ||
                    cancellationReason.trim().length < 3
                  }
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cancelMutation.isPending
                    ? "Cancelling..."
                    : "Confirm cancellation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingsManagementPage;
