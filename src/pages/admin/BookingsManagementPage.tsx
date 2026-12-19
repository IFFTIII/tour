
import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  CheckCircle2,
  XCircle,
  Ban,
  Eye,
  LoaderCircle,
} from "lucide-react";

import ErrorState from "../../components/feedback/ErrorState";
import AdminPageHeader from "../../layouts/AdminPageHeader";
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

const inputClasses =
  "w-full min-w-0 rounded-xl border border-white/70 bg-white/55 px-4 py-2.5 text-sm text-[#263F59] shadow-sm shadow-slate-900/5 outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/75 focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10";

const dateInputClasses =
  "w-full min-w-0 rounded-xl border border-white/70 bg-white/55 px-3 py-2.5 text-sm text-[#263F59] shadow-sm shadow-slate-900/5 outline-none backdrop-blur-xl transition hover:bg-white/75 focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10";

const glassButton =
  "rounded-xl border border-white/70 bg-white/55 px-4 py-2.5 text-sm font-semibold text-[#263F59] shadow-sm shadow-slate-900/5 backdrop-blur-xl transition hover:bg-white/85 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40";

const actionButtonBase =
  "inline-flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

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
    ],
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
        rejectionReason,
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
        cancellationReason,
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
    booking: Booking,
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
        return "border-[#367F91]/30 bg-[#367F91]/10 text-[#245D6B]";

      case "rejected":
        return "border-red-300/50 bg-red-100/70 text-red-800";

      case "pending":
        return "border-amber-300/50 bg-amber-100/70 text-amber-800";

      case "cancelled":
        return "border-slate-300/60 bg-slate-200/70 text-slate-700";

      default:
        return "border-slate-300/50 bg-slate-100/70 text-slate-700";
    }
  };

  const getNotificationStatusLabel = (
    status?: "pending" | "sent" | "failed",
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
    status?: "pending" | "sent" | "failed",
  ): string => {
    switch (status) {
      case "sent":
        return "border-[#367F91]/30 bg-[#367F91]/10 text-[#245D6B]";
      case "failed":
        return "border-red-300/50 bg-red-100/70 text-red-800";
      case "pending":
      default:
        return "border-amber-300/50 bg-amber-100/70 text-amber-800";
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
    status: "approved" | "rejected",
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
      `Are you sure you want to approve booking ${booking.reference}?`,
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
    event: FormEvent<HTMLFormElement>,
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
        "Please provide a cancellation reason of at least 3 characters.",
      );
      return;
    }

    if (reason.length > 1000) {
      setCancellationError(
        "Cancellation reason cannot exceed 1000 characters.",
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
        <AdminPageHeader
          title="Booking Management"
          description="Review, approve, cancel, and manage customer booking requests."
        />

        <div className="h-40 animate-pulse rounded-3xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl" />

        <div className="rounded-3xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
          <div className="h-11 animate-pulse rounded-xl bg-white/60" />
        </div>

        <div className="rounded-3xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="mb-4 h-14 rounded-xl bg-white/60 last:mb-0"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Booking Management"
          description="Review, approve, cancel, and manage customer booking requests."
        />

        <ErrorState
          title="Unable to load bookings"
          description="Something went wrong while loading booking requests."
          retry={() => {
            void refetch();
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Booking Management"
        description="Review, approve, cancel, and manage customer booking requests."
      />

      {statusMutation.isError && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/70 px-5 py-4 text-sm text-red-700 shadow-sm shadow-red-900/5 backdrop-blur-2xl"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-red-300/15 blur-2xl" />
          <p className="relative z-10">
            {statusMutation.error.message ||
              "Unable to update booking status. Please try again."}
          </p>
        </div>
      )}

      {cancelMutation.isError && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/70 px-5 py-4 text-sm text-red-700 shadow-sm shadow-red-900/5 backdrop-blur-2xl"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-red-300/15 blur-2xl" />
          <p className="relative z-10">
            {cancelMutation.error.message ||
              "Unable to cancel this booking. Please try again."}
          </p>
        </div>
      )}

      <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#14243D]/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/15 blur-3xl"
        />

        <div className="relative z-10 border-b border-white/70 px-5 py-5 sm:px-6">
          <h2 className="font-bold text-[#14243D]">
            Filter Bookings
          </h2>
          <p className="mt-1 text-xs text-[#53616A]">
            Narrow down booking requests using the filters below.
          </p>
        </div>

        <div className="relative z-10 space-y-5 p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div>
              <label
                htmlFor="booking-search"
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="booking-status"
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={inputClasses}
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
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={dateInputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="booking-end-date"
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={dateInputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="departure-start-date"
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={dateInputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="departure-end-date"
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={dateInputClasses}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/70 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:w-52">
              <label
                htmlFor="booking-sort"
                className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                className={inputClasses}
              >
                <option value="desc">Newest first</option>
                <option value="asc">Oldest first</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleClearFilters}
              className={glassButton}
            >
              Clear filters
            </button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#14243D]/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-2 border-b border-white/70 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h2 className="font-bold text-[#14243D]">
            Booking Requests
          </h2>

          <span className="w-fit rounded-full border border-white/70 bg-white/65 px-3 py-1.5 text-xs font-semibold text-[#53616A] shadow-sm backdrop-blur-xl">
            {totalBookings} total bookings
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="relative z-10 px-5 py-16 text-center">
            <h3 className="font-bold text-[#14243D]">
              No bookings found
            </h3>

            <p className="mt-2 text-sm text-[#53616A]">
              No booking requests match your current filters.
            </p>
          </div>
        ) : (
          <div className="relative z-10 overflow-x-auto">
            <table className="w-full min-w-300 text-left text-sm">
              <thead className="border-b border-white/70 bg-[#DCE2E3]/35 text-xs uppercase tracking-wide text-[#53616A]">
                <tr>
                  <th className="px-5 py-4 font-bold">Reference</th>
                  <th className="px-5 py-4 font-bold">Customer</th>
                  <th className="px-5 py-4 font-bold">Contact</th>
                  <th className="px-5 py-4 font-bold">Travellers</th>
                  <th className="px-5 py-4 font-bold">Booking date</th>
                  <th className="px-5 py-4 font-bold">Departure</th>
                  <th className="px-5 py-4 font-bold">Status</th>
                  <th className="px-5 py-4 font-bold">
                    Departure handling
                  </th>
                  <th className="px-5 py-4 font-bold">
                    Customer notification
                  </th>
                  <th className="px-5 py-4 text-right font-bold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/70">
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

                  const isApproving =
                    isUpdating &&
                    statusMutation.variables?.status === "approved";

                  const isRejecting =
                    isUpdating &&
                    statusMutation.variables?.status === "rejected";

                  return (
                    <tr
                      key={bookingId || booking.reference || index}
                      className="transition-colors duration-200 hover:bg-white/55"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-bold text-[#14243D]">
                        {booking.reference}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#263F59]">
                          {booking.fullName}
                        </p>
                        <p className="mt-1 text-xs text-[#53616A]">
                          {booking.email}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-[#53616A]">
                        {booking.phone}
                      </td>

                      <td className="px-5 py-4 font-medium text-[#263F59]">
                        {booking.travellers}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-[#53616A]">
                        {formatDate(booking.createdAt)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-[#53616A]">
                        {formatDate(booking.departureDate)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold capitalize ${getStatusClass(
                            String(booking.status),
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {cancellation ? (
                          <div className="space-y-1">
                            <span
                              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                                cancellation.required
                                  ? "border-amber-300/50 bg-amber-100/70 text-amber-800"
                                  : "border-[#367F91]/30 bg-[#367F91]/10 text-[#245D6B]"
                              }`}
                            >
                              {cancellation.required
                                ? "Handling required"
                                : "Handled"}
                            </span>

                            {cancellation.reason && (
                              <p
                                className="max-w-48 truncate text-xs text-[#53616A]"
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
                            className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getNotificationStatusClass(
                              cancellation.notificationStatus,
                            )}`}
                          >
                            {getNotificationStatusLabel(
                              cancellation.notificationStatus,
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
                                    : "Approve booking"
                                }
                                aria-label={`Approve booking ${booking.reference}`}
                                onClick={() =>
                                  handleStatusUpdate(booking, "approved")
                                }
                                className={`${actionButtonBase} border-[#367F91]/25 bg-[#EAF4F3]/80 text-[#367F91] hover:border-[#367F91]/40 hover:bg-[#DCEFED] focus-visible:ring-[#367F91]`}
                              >
                                {isApproving ? (
                                  <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <CheckCircle2 size={17} />
                                )}
                              </button>

                              <button
                                type="button"
                                disabled={isBusy || !bookingId}
                                title="Reject booking"
                                aria-label={`Reject booking ${booking.reference}`}
                                onClick={() =>
                                  handleStatusUpdate(booking, "rejected")
                                }
                                className={`${actionButtonBase} border-rose-200/70 bg-rose-50/75 text-rose-700 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-800 focus-visible:ring-rose-500`}
                              >
                                {isRejecting ? (
                                  <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <XCircle size={17} />
                                )}
                              </button>
                            </>
                          )}

                          {isCancellable && (
                            <button
                              type="button"
                              disabled={isBusy || !bookingId}
                              title="Cancel booking"
                              aria-label={`Cancel booking ${booking.reference}`}
                              onClick={() =>
                                handleOpenCancellation(booking)
                              }
                              className={`${actionButtonBase} border-red-200/70 bg-red-50/75 text-red-700 hover:border-red-300 hover:bg-red-100 hover:text-red-800 focus-visible:ring-red-500`}
                            >
                              {isCancelling ? (
                                <LoaderCircle
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Ban size={17} />
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleViewBooking(booking)}
                            disabled={!bookingId}
                            title="View booking details"
                            aria-label={`View details for booking ${booking.reference}`}
                            className={`${actionButtonBase} border-sky-200/70 bg-sky-50/75 text-sky-700 hover:border-sky-300 hover:bg-sky-100 hover:text-sky-800 focus-visible:ring-sky-500`}
                          >
                            <Eye size={17} />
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

        {totalBookings > 0 && (
          <div className="relative z-10 flex flex-col gap-3 border-t border-white/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#53616A]">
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
                className={glassButton}
              >
                Previous
              </button>

              <span className="min-w-16 text-center text-sm font-bold text-[#14243D]">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setPage((previous) =>
                    Math.min(previous + 1, totalPages),
                  )
                }
                className={glassButton}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      <RejectBookingDialog
        open={Boolean(rejectingBooking)}
        bookingReference={rejectingBooking?.reference || ""}
        loading={statusMutation.isPending}
        onConfirm={handleRejectBooking}
        onCancel={() => setRejectingBooking(null)}
      />

      {cancellingBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14243D]/55 p-4 backdrop-blur-md"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-title"
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-6 shadow-2xl shadow-[#14243D]/25 backdrop-blur-2xl"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#78B5C0]/20 blur-3xl"
            />

            <div className="relative z-10">
              <h2
                id="cancel-booking-title"
                className="text-lg font-bold text-[#14243D]"
              >
                Cancel booking
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#53616A]">
                You are cancelling booking{" "}
                <span className="font-bold text-[#14243D]">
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
                    className="mb-2 block text-sm font-semibold text-[#263F59]"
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
                    className={`${inputClasses} resize-y`}
                  />

                  <p className="mt-1 text-right text-xs text-[#53616A]">
                    {cancellationReason.length}/1000
                  </p>
                </div>

                {cancellationError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200/70 bg-red-50/80 px-4 py-3 text-sm text-red-700 backdrop-blur-xl"
                  >
                    {cancellationError}
                  </p>
                )}

                <div className="flex flex-wrap justify-end gap-3 border-t border-white/70 pt-4">
                  <button
                    type="button"
                    disabled={cancelMutation.isPending}
                    onClick={handleCloseCancellation}
                    className={glassButton}
                  >
                    Keep booking
                  </button>

                  <button
                    type="submit"
                    disabled={
                      cancelMutation.isPending ||
                      cancellationReason.trim().length < 3
                    }
                    className="rounded-xl border border-red-400/30 bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-red-900/10 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {cancelMutation.isPending
                      ? "Cancelling..."
                      : "Confirm cancellation"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingsManagementPage;
