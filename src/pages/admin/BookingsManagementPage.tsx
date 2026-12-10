
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import ErrorState from "../../components/feedback/ErrorState";

import bookingService from "../../features/bookings/services/bookingService";

import type {
  Booking,
  BookingFilters,
  BookingStatus,
} from "../../features/bookings/types/booking.types";

type StatusFilter = "all" | "pending" | "approved" | "rejected";

function BookingsManagementPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const filters = useMemo<BookingFilters>(
    () => ({
      search: search.trim(),
      status:
        statusFilter === "all"
          ? ""
          : (statusFilter as BookingStatus),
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
    staleTime: 1000 * 60,
    retry: 1,
  });

  const getBookingId = (booking: Booking): string => {
    const item = booking as Booking & {
      id?: string;
      _id?: string;
    };

    return item.id ?? item._id ?? "";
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
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Booking Management
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review and manage customer booking requests.
        </p>
      </div>

      {/* Search and Filters */}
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

      {/* Booking Table */}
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
            <table className="w-full min-w-212.5 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Reference
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Customer
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Contact
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Travellers
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {bookings.map((booking, index) => (
                  <tr
                    key={
                      getBookingId(booking) ||
                      booking.reference ||
                      index
                    }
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

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleViewBooking(booking)}
                        className="font-medium text-blue-600 transition hover:text-blue-800"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingsManagementPage;
