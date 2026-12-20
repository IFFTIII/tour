
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Compass,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Ticket,
  Users,
  XCircle,
} from "lucide-react";

import AdminPageHeader from "../../layouts/AdminPageHeader";
import { useAuthContext } from "../../context/AuthContext";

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

const currencyFormatter = (
  amount: number,
  currency = "PKR"
) => {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

const dateFormatter = (date?: string) => {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not specified";
  }

  return parsedDate.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const statusStyles: Record<
  BookingStatus,
  string
> = {
  pending:
    "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  approved:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  rejected:
    "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300",
  cancelled:
    "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
};

interface StatCardProps {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  iconClass: string;
}

function StatCard({
  title,
  value,
  description,
  icon,
  iconClass,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

function CustomerDashboardPage() {
  const { user } = useAuthContext();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");

  const firstName = user?.name?.trim().split(" ")[0] || "Traveler";

  const fetchBookings = useCallback(
    async (refresh = false) => {
      try {
        if (refresh) {
          setIsRefreshing(true);
        } else {
          setIsLoading(true);
        }

        setError("");

        const response =
          await bookingService.getMyBookings(bookingFilters);

        setBookings(response.bookings ?? []);
      } catch (err) {
        console.error("Customer dashboard booking fetch error:", err);

        setError(
          "We couldn't load your bookings. Please try again."
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    void fetchBookings();
  }, [fetchBookings]);

  const bookingStats = useMemo(() => {
    return {
      total: bookings.length,
      pending: bookings.filter(
        (booking) => booking.status === "pending"
      ).length,
      approved: bookings.filter(
        (booking) => booking.status === "approved"
      ).length,
      rejected: bookings.filter(
        (booking) => booking.status === "rejected"
      ).length,
    };
  }, [bookings]);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .slice(0, 5);
  }, [bookings]);

  return (
    <div className="space-y-8">
      {/* Shared page header */}
      <AdminPageHeader
        title={`Welcome back, ${firstName}!`}
        description="Your travel journey starts here. Track your bookings, explore upcoming trips, and manage your account from one place."
        eyebrow="Customer Dashboard"
        footerLabel="Your travel workspace"
      />

      {/* Booking statistics */}
      <section>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Booking Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              A quick summary of your travel requests.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void fetchBookings(true)}
            disabled={isRefreshing || isLoading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:self-auto"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Bookings"
            value={bookingStats.total}
            description="All your booking requests"
            icon={<Ticket className="h-5 w-5" />}
            iconClass="bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]"
          />

          <StatCard
            title="Pending"
            value={bookingStats.pending}
            description="Awaiting confirmation"
            icon={<Clock3 className="h-5 w-5" />}
            iconClass="bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
          />

          <StatCard
            title="Approved"
            value={bookingStats.approved}
            description="Confirmed bookings"
            icon={<CheckCircle2 className="h-5 w-5" />}
            iconClass="bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
          />

          <StatCard
            title="Rejected"
            value={bookingStats.rejected}
            description="Bookings not approved"
            icon={<XCircle className="h-5 w-5" />}
            iconClass="bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300"
          />
        </div>
      </section>

      {/* Quick access */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Quick Access
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your travel activities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            to="/customer/bookings"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#367F91]/40 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
                <CalendarDays className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  My Bookings
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  View your reservations
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#367F91]" />
          </Link>

          <Link
            to="/customer/reviews"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#367F91]/40 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                <Compass className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  My Reviews
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Manage your testimonials
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#367F91]" />
          </Link>

          <Link
            to="/customer/profile"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#367F91]/40 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                <Users className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  My Profile
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Update your account
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#367F91]" />
          </Link>
        </div>
      </section>

      {/* Recent bookings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Recent Bookings
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your latest travel requests.
            </p>
          </div>

          <Link
            to="/customer/bookings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#367F91] transition hover:text-[#245968] dark:text-[#78B5C0] dark:hover:text-white"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-500 dark:text-slate-400">
            <LoaderCircle className="mb-3 h-8 w-8 animate-spin text-[#367F91]" />
            <p className="text-sm">Loading your bookings...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <p className="text-sm font-medium text-red-700 dark:text-red-300">
              {error}
            </p>

            <button
              type="button"
              onClick={() => void fetchBookings()}
              className="mt-3 text-sm font-semibold text-red-700 underline dark:text-red-300"
            >
              Try again
            </button>
          </div>
        ) : recentBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
              <Ticket className="h-8 w-8" />
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white">
              No bookings yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              You haven't made a booking yet. Explore our tour packages
              and start planning your next journey.
            </p>

            <Link
              to="/packages"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245968]"
            >
              Explore Packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-[#367F91]/40 dark:border-slate-700 dark:hover:border-[#367F91]/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-slate-900 dark:text-white">
                      {booking.packageTitle}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                        statusStyles[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Reference: {booking.reference}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      {dateFormatter(booking.departureDate)}
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {booking.travellers}{" "}
                      {booking.travellers === 1 ? "traveler" : "travelers"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 dark:border-slate-700 sm:min-w-36 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Total amount
                    </p>

                    <p className="mt-1 font-bold text-[#367F91] dark:text-[#78B5C0]">
                      {currencyFormatter(
                        booking.totalPrice,
                        booking.currency
                      )}
                    </p>
                  </div>

                  <Link
                    to="/customer/bookings"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-[#367F91] dark:text-slate-300 dark:hover:text-[#78B5C0]"
                  >
                    Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Account information */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#367F91]/20 bg-[#367F91]/5 p-5 dark:border-[#78B5C0]/20 dark:bg-[#367F91]/10 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#78B5C0]/15 dark:text-[#78B5C0]">
            <MapPin className="h-6 w-6" />
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Ready for your next adventure?
            </h3>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Discover destinations and find a tour that suits your travel plans.
            </p>
          </div>
        </div>

        <Link
          to="/packages"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245968]"
        >
          Explore Tours
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}

export default CustomerDashboardPage;
