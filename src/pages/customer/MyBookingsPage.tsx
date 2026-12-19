
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

      <main className="min-h-[70vh] bg-slate-50 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-7">
          {/* Page heading */}
          <section className="relative isolate overflow-hidden rounded-2xl border border-white/60 bg-linear-to-r from-blue-600/95 via-indigo-600/95 to-violet-600/95 p-6 text-white shadow-xl shadow-blue-900/10 backdrop-blur-xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-blue-300/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100 sm:text-sm">
                  Customer Dashboard
                </p>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  My Bookings
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                  View your tour booking requests, departure details,
                  and booking status.
                </p>
              </div>

              <Button
                variant="outline"
                disabled={isLoggingOut}
                onClick={() => void handleLogout()}
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </section>

          {/* Booking statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
              <p className="text-sm font-medium text-slate-500">
                Total Bookings
              </p>

              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {isLoading ? "—" : totalBookings}
              </p>
            </div>

            <div className="rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
              <p className="text-sm font-medium text-slate-500">
                Current Page
              </p>

              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                {isLoading
                  ? "—"
                  : `${page} / ${Math.max(totalPages, 1)}`}
              </p>
            </div>
          </section>

          {/* Loading state */}
          {isLoading && (
            <section className="rounded-2xl border border-white/70 bg-white/45 p-12 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

              <p className="mt-4 text-sm font-medium text-slate-600">
                Loading your bookings...
              </p>
            </section>
          )}

          {/* Error state */}
          {isError && !isLoading && (
            <section className="rounded-2xl border border-red-200/70 bg-white/55 p-8 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
              <h2 className="text-lg font-semibold text-red-700">
                Unable to load your bookings
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                {error?.message ||
                  "Something went wrong while retrieving your bookings."}
              </p>

              <div className="mt-5">
                <Button onClick={() => void refetch()}>
                  Try Again
                </Button>
              </div>
            </section>
          )}

          {/* Empty state */}
          {!isLoading && !isError && bookings.length === 0 && (
            <section className="rounded-2xl border border-white/70 bg-white/45 px-6 py-16 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
              <h2 className="text-xl font-semibold text-slate-900">
                No bookings found
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                You haven't submitted any bookings yet. Explore
                our available tour packages and start planning
                your next journey.
              </p>

              <div className="mt-6">
                <Button
                  onClick={() => {
                    window.location.assign("/packages");
                  }}
                >
                  Explore Packages
                </Button>
              </div>
            </section>
          )}

          {/* Booking list */}
          {!isLoading && !isError && bookings.length > 0 && (
            <>
              <div className="space-y-5">
                {bookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="relative isolate overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-blue-400/5 blur-3xl"
                    />

                    {/* Booking reference and status */}
                    <div className="relative z-10 flex flex-col gap-4 border-b border-white/60 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Booking Reference
                        </p>

                        <p className="mt-1 text-lg font-bold tracking-wide text-slate-900">
                          {booking.reference}
                        </p>
                      </div>

                      <BookingStatusBadge status={booking.status} />
                    </div>

                    {/* Booking information */}
                    <div className="relative z-10 grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Tour Package
                        </p>

                        <p className="mt-2 font-semibold text-slate-900">
                          {booking.packageTitle}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Departure Date
                        </p>

                        <p className="mt-2 font-semibold text-slate-900">
                          {formatDate(booking.departureDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Return Date
                        </p>

                        <p className="mt-2 font-semibold text-slate-900">
                          {formatDate(booking.endDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Travellers
                        </p>

                        <p className="mt-2 font-semibold text-slate-900">
                          {booking.travellers}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Total Price
                        </p>

                        <p className="mt-2 font-semibold text-slate-900">
                          {formatPrice(
                            booking.totalPrice,
                            booking.currency
                          )}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Submitted On
                        </p>

                        <p className="mt-2 font-semibold text-slate-900">
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Special requests */}
                    {booking.specialRequests && (
                      <div className="relative z-10 border-t border-white/60 px-5 py-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Special Requests
                        </p>

                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                          {booking.specialRequests}
                        </p>
                      </div>
                    )}

                    {/* Pending status information */}
                    {booking.status === "pending" && (
                      <div className="relative z-10 border-t border-amber-200/60 bg-amber-50/65 px-5 py-4 backdrop-blur-lg">
                        <p className="text-sm font-semibold text-amber-800">
                          Awaiting Confirmation
                        </p>

                        <p className="mt-1 text-sm leading-6 text-amber-700">
                          Your booking request is being reviewed
                          by our team. We will contact you with
                          the next steps.
                        </p>
                      </div>
                    )}

                    {/* Rejected status information */}
                    {booking.status === "rejected" &&
                      booking.rejectionReason && (
                        <div className="relative z-10 border-t border-red-200/60 bg-red-50/65 px-5 py-4 backdrop-blur-lg">
                          <p className="text-sm font-semibold text-red-800">
                            Booking Rejected
                          </p>

                          <p className="mt-1 text-sm leading-6 text-red-700">
                            {booking.rejectionReason}
                          </p>
                        </div>
                      )}

                    {/* Cancelled status information */}
                    {booking.status === "cancelled" && (
                      <div className="relative z-10 border-t border-slate-200/70 bg-slate-100/65 px-5 py-4 backdrop-blur-lg">
                        <p className="text-sm font-semibold text-slate-800">
                          Booking Cancelled
                        </p>

                        {booking.cancellationReason && (
                          <p className="mt-1 text-sm leading-6 text-slate-600">
                            {booking.cancellationReason}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Departure cancellation notice */}
                    {booking.departureCancellation?.required && (
                      <div className="relative z-10 border-t border-orange-200/70 bg-orange-50/70 px-5 py-4 backdrop-blur-lg">
                        <p className="text-sm font-semibold text-orange-800">
                          Important: Departure Cancellation Notice
                        </p>

                        <p className="mt-1 text-sm leading-6 text-orange-700">
                          Your selected departure has been
                          cancelled or affected. Our team needs
                          to review your booking and contact you
                          regarding the next steps.
                        </p>

                        {booking.departureCancellation.reason && (
                          <p className="mt-2 text-sm leading-6 text-orange-800">
                            <span className="font-semibold">
                              Reason:{" "}
                            </span>
                            {booking.departureCancellation.reason}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/70 bg-white/45 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:flex-row">
                  <p className="text-sm font-medium text-slate-600">
                    Page {page} of {totalPages}
                  </p>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      disabled={page <= 1}
                      onClick={() => {
                        setPage((current) =>
                          Math.max(1, current - 1)
                        );
                      }}
                    >
                      Previous
                    </Button>

                    <Button
                      disabled={page >= totalPages}
                      onClick={() => {
                        setPage((current) =>
                          Math.min(totalPages, current + 1)
                        );
                      }}
                    >
                      Next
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
