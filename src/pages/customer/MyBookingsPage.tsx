
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  ClipboardList,
  Compass,
  Users,
  Wallet,
  Clock3,
  LogOut,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Button from "../../components/ui/Button";

import BookingStatusBadge from "../../features/bookings/components/BookingStatusBadge";
import useMyBookings from "../../features/bookings/hooks/useMyBookings";

import { useAuthContext } from "../../context/AuthContext";

function formatDate(value?: string): string {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatPrice(amount: number, currency: string): string {
  return `${currency} ${amount.toLocaleString("en-PK")}`;
}

function MyBookingsPage() {
  const navigate = useNavigate();
  const { logout } = useAuthContext();

  const [page, setPage] = useState(1);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const {
    bookings,
    pagination,
    isLoading,
    isError,
    error,
    refetch,
  } = useMyBookings({
    page,
    limit: 10,
    sortOrder: "desc",
  });

  const totalPages = pagination?.totalPages ?? 0;
  const totalBookings = pagination?.total ?? 0;

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error("Customer logout failed:", error);

      window.alert(
        "Logout could not be completed. Please try again."
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <Header activePath="/my-bookings" />

      <main className="min-h-[70vh] bg-[#F4F7F7] px-4 py-10 transition-colors duration-300 dark:bg-[#0B1422] sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-8">

          {/* Page Header */}
          <section className="relative isolate overflow-hidden rounded-3xl border border-white/20 bg-linear-to-br from-[#14243D] via-[#1B4356] to-[#367F91] p-6 text-white shadow-xl shadow-[#14243D]/10 sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#78B5C0]/20 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">
                  <Compass className="h-3.5 w-3.5 text-[#B8E0E5]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6E0E7]">
                    Customer Dashboard
                  </span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  My Bookings
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#D6E0E7] sm:text-base">
                  Manage your tour booking requests, review departure
                  details, and stay updated on your travel plans.
                </p>
              </div>

              <Button
                variant="outline"
                disabled={isLoggingOut}
                onClick={() => void handleLogout()}
              >
                <span className="inline-flex items-center gap-2">
                  <LogOut className="h-4 w-4" />
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </span>
              </Button>
            </div>
          </section>

          {/* Booking Statistics */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="group rounded-2xl border border-white/80 bg-white/75 p-6 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-[#14243D]/65 dark:shadow-black/10 dark:hover:bg-[#192D47]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Total Bookings
                  </p>

                  <p className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] dark:text-slate-100">
                    {isLoading ? "—" : totalBookings}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] transition-colors group-hover:bg-[#367F91]/15 dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
                  <ClipboardList className="h-6 w-6" />
                </div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/80 bg-white/75 p-6 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-[#14243D]/65 dark:shadow-black/10 dark:hover:bg-[#192D47]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Current Page
                  </p>

                  <p className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] dark:text-slate-100">
                    {isLoading
                      ? "—"
                      : `${page} / ${Math.max(totalPages, 1)}`}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#78B5C0]/15 text-[#367F91] transition-colors group-hover:bg-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
                  <CalendarDays className="h-6 w-6" />
                </div>
              </div>
            </div>
          </section>

          {/* Loading State */}
          {isLoading && (
            <section className="rounded-2xl border border-white/80 bg-white/75 p-12 text-center shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#14243D]/65 dark:shadow-black/10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#367F91]/10 dark:bg-[#367F91]/20">
                <RefreshCw className="h-6 w-6 animate-spin text-[#367F91] dark:text-[#78B5C0]" />
              </div>

              <p className="mt-4 text-sm font-medium text-[#14243D] dark:text-slate-100">
                Loading your bookings...
              </p>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Please wait while we retrieve your travel details.
              </p>
            </section>
          )}

          {/* Error State */}
          {isError && !isLoading && (
            <section className="rounded-2xl border border-red-200 bg-white/80 p-8 text-center shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-red-400/20 dark:bg-[#14243D]/75">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                <AlertCircle className="h-6 w-6" />
              </div>

              <h2 className="mt-4 text-lg font-semibold text-[#14243D] dark:text-slate-100">
                Unable to load your bookings
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
                {error?.message ||
                  "Something went wrong while retrieving your bookings."}
              </p>

              <div className="mt-5">
                <Button onClick={() => void refetch()}>
                  <span className="inline-flex items-center gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Try Again
                  </span>
                </Button>
              </div>
            </section>
          )}

          {/* Empty State */}
          {!isLoading && !isError && bookings.length === 0 && (
            <section className="relative isolate overflow-hidden rounded-3xl border border-white/80 bg-white/75 px-6 py-16 text-center shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#14243D]/65 dark:shadow-black/10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/10 blur-3xl"
              />

              <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
                <Compass className="h-8 w-8" />
              </div>

              <h2 className="relative z-10 mt-6 text-xl font-bold text-[#14243D] dark:text-slate-100">
                No bookings found
              </h2>

              <p className="relative z-10 mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
                You haven't submitted any bookings yet. Explore
                our available tour packages and start planning
                your next journey through Northern Pakistan.
              </p>

              <div className="relative z-10 mt-7">
                <Button
                  onClick={() => {
                    window.location.assign("/packages");
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    Explore Packages
                    <Compass className="h-4 w-4" />
                  </span>
                </Button>
              </div>
            </section>
          )}

          {/* Booking List */}
          {!isLoading && !isError && bookings.length > 0 && (
            <>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
                  <ClipboardList className="h-5 w-5" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
                    Your Booking History
                  </h2>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Your latest booking requests appear first.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {bookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="relative isolate overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-[#14243D]/65 dark:shadow-black/10 dark:hover:bg-[#192D47]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/10 blur-3xl"
                    />

                    {/* Booking Reference and Status */}
                    <div className="relative z-10 flex flex-col gap-4 border-b border-slate-100 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                          Booking Reference
                        </p>

                        <p className="mt-2 text-lg font-bold tracking-wide text-[#14243D] dark:text-slate-100">
                          {booking.reference}
                        </p>
                      </div>

                      <BookingStatusBadge status={booking.status} />
                    </div>

                    {/* Booking Information */}
                    <div className="relative z-10 grid grid-cols-1 gap-x-8 gap-y-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
                      <div>
                        <div className="flex items-center gap-2 text-[#367F91] dark:text-[#78B5C0]">
                          <Compass className="h-4 w-4" />

                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Tour Package
                          </p>
                        </div>

                        <p className="mt-2 font-semibold leading-6 text-[#14243D] dark:text-slate-100">
                          {booking.packageTitle}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-[#367F91] dark:text-[#78B5C0]">
                          <CalendarDays className="h-4 w-4" />

                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Departure Date
                          </p>
                        </div>

                        <p className="mt-2 font-semibold text-[#14243D] dark:text-slate-100">
                          {formatDate(booking.departureDate)}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-[#367F91] dark:text-[#78B5C0]">
                          <CalendarDays className="h-4 w-4" />

                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Return Date
                          </p>
                        </div>

                        <p className="mt-2 font-semibold text-[#14243D] dark:text-slate-100">
                          {formatDate(booking.endDate)}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-[#367F91] dark:text-[#78B5C0]">
                          <Users className="h-4 w-4" />

                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Travellers
                          </p>
                        </div>

                        <p className="mt-2 font-semibold text-[#14243D] dark:text-slate-100">
                          {booking.travellers}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-[#367F91] dark:text-[#78B5C0]">
                          <Wallet className="h-4 w-4" />

                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Total Price
                          </p>
                        </div>

                        <p className="mt-2 font-semibold text-[#14243D] dark:text-slate-100">
                          {formatPrice(
                            booking.totalPrice,
                            booking.currency
                          )}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-[#367F91] dark:text-[#78B5C0]">
                          <Clock3 className="h-4 w-4" />

                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Submitted On
                          </p>
                        </div>

                        <p className="mt-2 font-semibold text-[#14243D] dark:text-slate-100">
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Special Requests */}
                    {booking.specialRequests && (
                      <div className="relative z-10 border-t border-slate-100 px-5 py-5 dark:border-white/10 sm:px-6">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Special Requests
                        </p>

                        <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700 dark:text-slate-300">
                          {booking.specialRequests}
                        </p>
                      </div>
                    )}

                    {/* Pending Status */}
                    {booking.status === "pending" && (
                      <div className="relative z-10 border-t border-amber-200/70 bg-amber-50/70 px-5 py-5 dark:border-amber-400/20 dark:bg-amber-500/10 sm:px-6">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                            <Clock3 className="h-4 w-4" />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                              Awaiting Confirmation
                            </p>

                            <p className="mt-1 text-sm leading-6 text-amber-800 dark:text-amber-100/80">
                              Your booking request is being reviewed
                              by our team. We will contact you with
                              the next steps.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Rejected Status */}
                    {booking.status === "rejected" &&
                      booking.rejectionReason && (
                        <div className="relative z-10 border-t border-red-200/70 bg-red-50/70 px-5 py-5 dark:border-red-400/20 dark:bg-red-500/10 sm:px-6">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300">
                              <AlertCircle className="h-4 w-4" />
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-red-900 dark:text-red-200">
                                Booking Rejected
                              </p>

                              <p className="mt-1 text-sm leading-6 text-red-800 dark:text-red-100/80">
                                {booking.rejectionReason}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                    {/* Cancelled Status */}
                    {booking.status === "cancelled" && (
                      <div className="relative z-10 border-t border-slate-200 bg-slate-50/80 px-5 py-5 dark:border-slate-500/20 dark:bg-slate-500/10 sm:px-6">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700 dark:bg-slate-400/15 dark:text-slate-300">
                            <Info className="h-4 w-4" />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                              Booking Cancelled
                            </p>

                            {booking.cancellationReason && (
                              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                {booking.cancellationReason}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Departure Cancellation Notice */}
                    {booking.departureCancellation?.required && (
                      <div className="relative z-10 border-t border-orange-200/70 bg-orange-50/80 px-5 py-5 dark:border-orange-400/20 dark:bg-orange-500/10 sm:px-6">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300">
                            <AlertCircle className="h-4 w-4" />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-orange-900 dark:text-orange-200">
                              Important: Departure Cancellation Notice
                            </p>

                            <p className="mt-1 text-sm leading-6 text-orange-800 dark:text-orange-100/80">
                              Your selected departure has been
                              cancelled or affected. Our team needs
                              to review your booking and contact you
                              regarding the next steps.
                            </p>

                            {booking.departureCancellation.reason && (
                              <p className="mt-2 text-sm leading-6 text-orange-900 dark:text-orange-100">
                                <span className="font-semibold">
                                  Reason:{" "}
                                </span>
                                {booking.departureCancellation.reason}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Approved Status */}
                    {booking.status === "approved" && (
                      <div className="relative z-10 border-t border-[#78B5C0]/40 bg-[#78B5C0]/10 px-5 py-4 dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 sm:px-6">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#367F91] dark:text-[#78B5C0]" />

                          <div>
                            <p className="text-sm font-semibold text-[#14243D] dark:text-slate-100">
                              Booking Approved
                            </p>

                            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                              Your booking request has been approved.
                              Please follow any instructions shared
                              by our team regarding your trip.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/75 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#14243D]/65 dark:shadow-black/10 sm:flex-row">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    Page{" "}
                    <span className="font-bold text-[#14243D] dark:text-slate-100">
                      {page}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-[#14243D] dark:text-slate-100">
                      {totalPages}
                    </span>
                  </p>

                  <div className="flex w-full gap-3 sm:w-auto">
                    <Button
                      variant="outline"
                      disabled={page <= 1}
                      onClick={() => {
                        setPage((current) =>
                          Math.max(1, current - 1)
                        );
                      }}
                    >
                      <span className="inline-flex items-center gap-2">
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </span>
                    </Button>

                    <Button
                      disabled={page >= totalPages}
                      onClick={() => {
                        setPage((current) =>
                          Math.min(totalPages, current + 1)
                        );
                      }}
                    >
                      <span className="inline-flex items-center gap-2">
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default MyBookingsPage;
