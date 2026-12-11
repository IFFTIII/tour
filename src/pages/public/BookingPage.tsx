
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import BookingForm, {
  type BookingFormValues,
} from "../../features/bookings/components/BookingForm";

import useCreateBooking from "../../features/bookings/hooks/useCreateBooking";
import usePackage from "../../features/packages/hooks/usePackage";
import { useDepartures } from "../../features/departures/hooks/useDepartures";

import type { CreateBookingPayload } from "../../features/bookings/types/booking.types";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      "Unable to complete your request. Please try again."
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function BookingPage() {
  const navigate = useNavigate();
  const { packageId } = useParams<{ packageId: string }>();

  const [selectedDepartureId, setSelectedDepartureId] = useState("");
  const [submissionError, setSubmissionError] = useState("");

  // Fetch selected package.
  const {
    data: tourPackage,
    isLoading: isPackageLoading,
    isError: isPackageError,
    error: packageError,
    refetch: refetchPackage,
  } = usePackage(packageId ?? "");

  // Fetch available scheduled departures for this package.
  const {
    departures,
    isLoading: isDeparturesLoading,
    isError: isDeparturesError,
    error: departuresError,
    refetch: refetchDepartures,
  } = useDepartures({
    packageId: packageId ?? "",
    status: "scheduled",
    sortOrder: "asc",
  });

  const { createBooking, isCreating } = useCreateBooking();

  const selectedDeparture = departures.find(
    (departure) => departure.id === selectedDepartureId,
  );

  const isAvailable =
    Boolean(tourPackage?.isActive) &&
    Boolean(selectedDeparture) &&
    selectedDeparture?.status === "scheduled" &&
    selectedDeparture.remainingSeats > 0;

  const handleSubmit = async (values: BookingFormValues) => {
    if (!tourPackage || !packageId) {
      setSubmissionError("The selected tour package could not be found.");
      return;
    }

    if (!tourPackage.isActive) {
      setSubmissionError(
        "This tour package is currently unavailable for booking.",
      );
      return;
    }

    if (!selectedDeparture) {
      setSubmissionError("Please select a departure date before continuing.");
      return;
    }

    if (selectedDeparture.status !== "scheduled") {
      setSubmissionError(
        "The selected departure is no longer available.",
      );
      return;
    }

    if (selectedDeparture.remainingSeats <= 0) {
      setSubmissionError(
        "There are no available seats for this departure.",
      );
      return;
    }

    if (values.travellers > selectedDeparture.remainingSeats) {
      setSubmissionError(
        `Only ${selectedDeparture.remainingSeats} seats are available for this departure.`,
      );
      return;
    }

    setSubmissionError("");

    const payload: CreateBookingPayload = {
      packageId,
      departureId: selectedDeparture.id,
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      travellers: values.travellers,
      ...(values.specialRequests.trim()
        ? {
            specialRequests: values.specialRequests.trim(),
          }
        : {}),
    };

    try {
      const booking = await createBooking(payload);

      navigate(
        `/booking/success/${encodeURIComponent(booking.reference)}`,
        { replace: true },
      );
    } catch (submitError) {
      setSubmissionError(getErrorMessage(submitError));
    }
  };

  // Loading state.
  if (isPackageLoading || isDeparturesLoading) {
    return (
      <>
        <Header activePath="/packages" />

        <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

            <p className="mt-4 text-sm text-slate-600">
              Loading booking information...
            </p>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // Package or departure loading error.
  if (
    isPackageError ||
    !tourPackage ||
    isDeparturesError
  ) {
    const errorMessage = isPackageError
      ? getErrorMessage(packageError)
      : isDeparturesError
        ? getErrorMessage(departuresError)
        : "The selected tour package could not be found.";

    const handleRetry = async () => {
      await Promise.all([
        refetchPackage(),
        refetchDepartures(),
      ]);
    };

    return (
      <>
        <Header activePath="/packages" />

        <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-slate-900">
              Unable to Load Booking Information
            </h1>

            <p className="mt-3 text-sm text-slate-600">
              {errorMessage}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Try Again
              </button>

              <button
                type="button"
                onClick={() => navigate("/packages")}
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Browse Packages
              </button>
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  const hasAvailableDepartures = departures.some(
    (departure) =>
      departure.status === "scheduled" &&
      departure.remainingSeats > 0,
  );

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <button
              type="button"
              onClick={() => navigate(`/packages/${packageId}`)}
              className="text-sm font-medium text-blue-600 transition hover:text-blue-800"
            >
              ← Back to Package Details
            </button>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              Complete Your Booking
            </h1>

            <p className="mt-2 text-slate-600">
              Select your preferred departure date and submit your
              information to request a reservation.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_380px]">
            {/* Booking form */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-7">
                <h2 className="text-lg font-bold text-slate-900">
                  Select Your Departure
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Choose an available departure date for this tour.
                </p>

                <label
                  htmlFor="departure"
                  className="mb-2 mt-5 block text-sm font-semibold text-slate-700"
                >
                  Available Departure Dates
                </label>

                <select
                  id="departure"
                  value={selectedDepartureId}
                  onChange={(event) => {
                    setSelectedDepartureId(event.target.value);
                    setSubmissionError("");
                  }}
                  disabled={!tourPackage.isActive || !hasAvailableDepartures}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                >
                  <option value="">
                    Select a departure date
                  </option>

                  {departures.map((departure) => (
                    <option
                      key={departure.id}
                      value={departure.id}
                      disabled={
                        departure.status !== "scheduled" ||
                        departure.remainingSeats <= 0
                      }
                    >
                      {formatDate(departure.departureDate)}
                      {" — "}
                      {departure.remainingSeats} seats available
                    </option>
                  ))}
                </select>

                {!tourPackage.isActive && (
                  <p className="mt-2 text-sm text-red-600">
                    This tour package is currently inactive.
                  </p>
                )}

                {tourPackage.isActive && !hasAvailableDepartures && (
                  <p className="mt-2 text-sm text-red-600">
                    No scheduled departures currently have available seats.
                    Please check again later.
                  </p>
                )}

                {selectedDeparture && (
                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <p className="text-sm font-semibold text-blue-900">
                      Selected Departure
                    </p>

                    <div className="mt-3 flex justify-between gap-4 text-sm">
                      <span className="text-blue-700">
                        Departure
                      </span>

                      <span className="font-semibold text-blue-950">
                        {formatDate(selectedDeparture.departureDate)}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between gap-4 text-sm">
                      <span className="text-blue-700">
                        Return / End Date
                      </span>

                      <span className="font-semibold text-blue-950">
                        {formatDate(selectedDeparture.endDate)}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between gap-4 text-sm">
                      <span className="text-blue-700">
                        Available Seats
                      </span>

                      <span className="font-semibold text-blue-950">
                        {selectedDeparture.remainingSeats}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 pt-7">
                <h2 className="mb-5 text-lg font-bold text-slate-900">
                  Your Information
                </h2>

                <BookingForm
                  onSubmit={handleSubmit}
                  submitting={isCreating}
                />
              </div>

              {submissionError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {submissionError}
                </div>
              )}
            </section>

            {/* Package summary */}
            <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {tourPackage.image ? (
                <img
                  src={tourPackage.image}
                  alt={tourPackage.name}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-slate-100 text-slate-400">
                  No package image available
                </div>
              )}

              <div className="space-y-4 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    Selected Tour Package
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {tourPackage.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {tourPackage.destination}
                  </p>
                </div>

                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      Departure Date
                    </span>

                    <span className="text-right font-medium text-slate-900">
                      {selectedDeparture
                        ? formatDate(selectedDeparture.departureDate)
                        : "Not selected"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      Price Per Person
                    </span>

                    <span className="font-semibold text-slate-900">
                      {formatPrice(
                        tourPackage.price,
                        tourPackage.currency,
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      Available Seats
                    </span>

                    <span className="font-medium text-slate-900">
                      {selectedDeparture
                        ? selectedDeparture.remainingSeats
                        : "Select a departure"}
                    </span>
                  </div>
                </div>

                <div
                  className={`rounded-xl p-4 text-sm ${
                    isAvailable
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {isAvailable
                    ? "This departure is available. Final seat availability will be checked when your request is processed."
                    : "Select an available departure to continue with your booking."}
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-sm font-semibold text-slate-900">
                    Booking Policy
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Submitting this form creates a booking request,
                    not a confirmed reservation. No online payment is
                    collected at this stage. Our booking team will
                    contact you after reviewing your request.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default BookingPage;
