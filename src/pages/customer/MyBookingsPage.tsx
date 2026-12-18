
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

  // Handle customer logout.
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

      <main className="min-h-[70vh] bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Customer Dashboard
              </p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900">
                My Bookings
              </h1>

              <p className="mt-2 text-sm text-slate-600">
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

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Total Bookings
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {isLoading ? "—" : totalBookings}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Current Page
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {isLoading
                  ? "—"
                  : `${page} / ${Math.max(totalPages, 1)}`}
              </p>
            </div>
          </div>

          {isLoading && (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

              <p className="mt-4 text-sm font-medium text-slate-600">
                Loading your bookings...
              </p>
            </div>
          )}

          {isError && !isLoading && (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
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
            </div>
          )}

          {!isLoading && !isError && bookings.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">
                No bookings found
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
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
            </div>
          )}

          {!isLoading && !isError && bookings.length > 0 && (
            <>
              <div className="space-y-5">
                {bookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Booking Reference
                        </p>

                        <p className="mt-1 text-lg font-bold text-slate-900">
                          {booking.reference}
                        </p>
                      </div>

                      <BookingStatusBadge status={booking.status} />
                    </div>

                    <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 lg:grid-cols-3">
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

                    {booking.specialRequests && (
                      <div className="border-t border-slate-100 px-5 py-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Special Requests
                        </p>

                        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
                          {booking.specialRequests}
                        </p>
                      </div>
                    )}

                    {booking.status === "pending" && (
                      <div className="border-t border-amber-100 bg-amber-50 px-5 py-4">
                        <p className="text-sm font-semibold text-amber-800">
                          Awaiting Confirmation
                        </p>

                        <p className="mt-1 text-sm text-amber-700">
                          Your booking request is being reviewed
                          by our team. We will contact you with
                          the next steps.
                        </p>
                      </div>
                    )}

                    {booking.status === "rejected" &&
                      booking.rejectionReason && (
                        <div className="border-t border-red-100 bg-red-50 px-5 py-4">
                          <p className="text-sm font-semibold text-red-800">
                            Booking Rejected
                          </p>

                          <p className="mt-1 text-sm text-red-700">
                            {booking.rejectionReason}
                          </p>
                        </div>
                      )}

                    {booking.status === "cancelled" && (
                      <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                        <p className="text-sm font-semibold text-slate-800">
                          Booking Cancelled
                        </p>

                        {booking.cancellationReason && (
                          <p className="mt-1 text-sm text-slate-600">
                            {booking.cancellationReason}
                          </p>
                        )}
                      </div>
                    )}

                    {booking.departureCancellation?.required && (
                      <div className="border-t border-orange-200 bg-orange-50 px-5 py-4">
                        <p className="text-sm font-semibold text-orange-800">
                          Important: Departure Cancellation Notice
                        </p>

                        <p className="mt-1 text-sm text-orange-700">
                          Your selected departure has been
                          cancelled or affected. Our team needs
                          to review your booking and contact you
                          regarding the next steps.
                        </p>

                        {booking.departureCancellation.reason && (
                          <p className="mt-2 text-sm text-orange-800">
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

              {totalPages > 1 && (
                <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
                  <p className="text-sm text-slate-600">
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
