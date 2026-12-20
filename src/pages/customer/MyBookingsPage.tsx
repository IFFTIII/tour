
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Users,
  RefreshCw,
  Search,
  ClipboardList,
  ArrowRight,
  Clock3,
  CheckCircle2,
  XCircle,
  Ticket,
} from "lucide-react";

import AdminPageHeader from "../../layouts/AdminPageHeader";

import bookingService from "../../features/bookings/services/bookingService";
import type {
  Booking,
  BookingStatus,
} from "../../features/bookings/types/booking.types";

const bookingFilters = {
  page: 1,
  limit: 100,
  sortOrder: "desc" as const,
};

function formatCurrency(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: currency || "PKR",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency || "PKR"} ${amount.toLocaleString("en-PK")}`;
  }
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const statusStyles: Record<BookingStatus, string> = {
  pending:
    "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800",
  approved:
    "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800",
  rejected:
    "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:ring-rose-800",
  cancelled:
    "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
};

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
];

function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await bookingService.getMyBookings(bookingFilters);
      setBookings(result.bookings ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to retrieve your bookings.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  const filteredBookings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesSearch =
        !normalizedSearch ||
        booking.packageTitle.toLowerCase().includes(normalizedSearch) ||
        booking.reference.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "all" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const stats = useMemo(
    () => ({
      total: bookings.length,
      pending: bookings.filter((booking) => booking.status === "pending").length,
      approved: bookings.filter((booking) => booking.status === "approved").length,
      rejected: bookings.filter((booking) => booking.status === "rejected").length,
    }),
    [bookings],
  );

  const statCards = [
    {
      title: "Total Bookings",
      value: stats.total,
      description: "All booking requests",
      icon: Ticket,
      color: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300",
    },
    {
      title: "Pending",
      value: stats.pending,
      description: "Awaiting review",
      icon: Clock3,
      color: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
    },
    {
      title: "Approved",
      value: stats.approved,
      description: "Approved requests",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
    },
    {
      title: "Rejected",
      value: stats.rejected,
      description: "Requests not approved",
      icon: XCircle,
      color: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 pb-8 text-slate-900 dark:text-slate-100">
      {/* Shared customer page header */}
      <AdminPageHeader
        title="My Bookings"
        description="Keep track of your tour requests, departure dates, and booking confirmations in one place."
        eyebrow="Customer Dashboard"
        footerLabel="Your booking workspace"
      />

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Booking Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Your current booking activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {loading ? "—" : stat.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {stat.description}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Search and filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Find a Booking
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search by package name, reference, or booking status.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search package or booking reference..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#367F91] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => void loadBookings()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#286b7b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing {filteredBookings.length} of {bookings.length} bookings
          </span>

          {(search || statusFilter !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
              className="font-semibold text-[#367F91] hover:text-[#245968] dark:text-[#69b5c4]"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Booking list */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Your Booking Requests
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review the details and current status of your bookings.
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-60 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#367F91]/20 border-t-[#367F91]" />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Loading your bookings...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
            <p>{error}</p>

            <button
              type="button"
              onClick={() => void loadBookings()}
              className="mt-3 font-semibold underline underline-offset-2"
            >
              Try again
            </button>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <ClipboardList size={30} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              {bookings.length === 0
                ? "No bookings yet"
                : "No matching bookings"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
              {bookings.length === 0
                ? "Your tour booking requests will appear here after you submit a booking."
                : "Try changing your search term or booking status filter."}
            </p>

            {bookings.length === 0 && (
              <Link
                to="/packages"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#286b7b]"
              >
                Explore Packages
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <article
                key={booking.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {booking.packageTitle}
                      </h3>

                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${statusStyles[booking.status]}`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Booking reference: {booking.reference}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Booking total
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#367F91] dark:text-[#78B5C0]">
                      {formatCurrency(booking.totalPrice, booking.currency)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-sky-50 p-2 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300">
                      <CalendarDays size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Departure
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {formatDate(booking.departureDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-emerald-50 p-2 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                      <Users size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Travelers
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {booking.travellers}{" "}
                        {booking.travellers === 1 ? "traveler" : "travelers"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-amber-50 p-2 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Submitted
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {formatDate(booking.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {booking.status === "rejected" && booking.rejectionReason && (
                  <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-900 dark:bg-rose-950/40">
                    <p className="text-xs font-bold text-rose-700 dark:text-rose-300">
                      Review information
                    </p>
                    <p className="mt-1 text-sm leading-6 text-rose-700 dark:text-rose-200">
                      {booking.rejectionReason}
                    </p>
                  </div>
                )}

                {booking.status === "pending" && (
                  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                    <p className="text-sm leading-6 text-amber-800 dark:text-amber-200">
                      Your booking request is awaiting review by our team.
                      You can check this page for status updates.
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default MyBookingsPage;
