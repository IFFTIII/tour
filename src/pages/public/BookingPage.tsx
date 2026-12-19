
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import BookingForm, {
  type BookingFormValues,
} from "../../features/bookings/components/BookingForm";

import useCreateBooking from "../../features/bookings/hooks/useCreateBooking";
import usePublicPackage from "../../features/packages/hooks/usePublicPackage";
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
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-PK", {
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

  const {
    data: tourPackage,
    isLoading: isPackageLoading,
    isError: isPackageError,
    error: packageError,
    refetch: refetchPackage,
  } = usePublicPackage(packageId ?? "");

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
    selectedDeparture !== undefined &&
    selectedDeparture.status === "scheduled" &&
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
      setSubmissionError("The selected departure is no longer available.");
      return;
    }

    if (selectedDeparture.remainingSeats <= 0) {
      setSubmissionError("There are no available seats for this departure.");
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

        <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF9F5] px-4 py-12">
          <div className="rounded-2xl border border-[#DCE2E3] bg-white p-10 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#E9E5DB] border-t-[#367F91]" />

            <p className="mt-4 text-sm font-medium text-[#53616A]">
              Loading booking information...
            </p>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // Package or departure loading error.
  if (isPackageError || !tourPackage || isDeparturesError) {
    const errorMessage = isPackageError
      ? getErrorMessage(packageError)
      : isDeparturesError
        ? getErrorMessage(departuresError)
        : "The selected tour package could not be found.";

    const handleRetry = async () => {
      await Promise.all([refetchPackage(), refetchDepartures()]);
    };

    return (
      <>
        <Header activePath="/packages" />

        <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF9F5] px-4 py-12">
          <div className="w-full max-w-lg rounded-2xl border border-[#DCE2E3] bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-[#14243D]">
              Unable to Load Booking Information
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#53616A]">
              {errorMessage}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2C6979]"
              >
                Try Again
              </button>

              <button
                type="button"
                onClick={() => navigate("/packages")}
                className="rounded-xl border border-[#DCE2E3] bg-[#FAF9F5] px-5 py-3 text-sm font-semibold text-[#263F59] transition hover:bg-[#E9E5DB]"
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

      <main className="min-h-screen bg-[#FAF9F5] px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl space-y-7">
          {/* Page heading */}
          <section className="relative isolate overflow-hidden rounded-2xl bg-[#14243D] p-6 text-white shadow-lg shadow-[#14243D]/10 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#367F91]/20 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-[#263F59]/60 blur-3xl"
            />

            <div className="relative z-10">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/packages/${encodeURIComponent(packageId ?? "")}`,
                  )
                }
                className="text-sm font-medium text-[#B8D9DE] transition hover:text-white"
              >
                ← Back to Package Details
              </button>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#78B5C0] sm:text-sm">
                TourFlow Reservations
              </p>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Complete Your Booking
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#D6E0E7] sm:text-base">
                Select your preferred departure date and submit your
                information to request a reservation.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_380px]">
            {/* Booking form */}
            <section className="rounded-2xl border border-[#DCE2E3] bg-white p-6 shadow-sm sm:p-8">
              <div className="relative z-10">
                <div className="mb-7">
                  <h2 className="text-lg font-bold text-[#14243D]">
                    Select Your Departure
                  </h2>

                  <p className="mt-1 text-sm text-[#53616A]">
                    Choose an available departure date for this tour.
                  </p>

                  <label
                    htmlFor="departure"
                    className="mb-2 mt-5 block text-sm font-semibold text-[#263F59]"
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
                    disabled={
                      !tourPackage.isActive || !hasAvailableDepartures
                    }
                    className="w-full rounded-xl border border-[#DCE2E3] bg-[#FAF9F5] px-4 py-3 text-sm text-[#14243D] outline-none transition focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/15 disabled:cursor-not-allowed disabled:bg-[#E9E5DB]/60"
                  >
                    <option value="">Select a departure date</option>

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
                    <div className="mt-4 rounded-xl border border-[#B8D9DE] bg-[#EAF2F3] p-4">
                      <p className="text-sm font-semibold text-[#14243D]">
                        Selected Departure
                      </p>

                      <div className="mt-3 flex justify-between gap-4 text-sm">
                        <span className="text-[#53616A]">Departure</span>
                        <span className="text-right font-semibold text-[#14243D]">
                          {formatDate(selectedDeparture.departureDate)}
                        </span>
                      </div>

                      <div className="mt-2 flex justify-between gap-4 text-sm">
                        <span className="text-[#53616A]">Return / End Date</span>
                        <span className="text-right font-semibold text-[#14243D]">
                          {formatDate(selectedDeparture.endDate)}
                        </span>
                      </div>

                      <div className="mt-2 flex justify-between gap-4 text-sm">
                        <span className="text-[#53616A]">Available Seats</span>
                        <span className="font-semibold text-[#14243D]">
                          {selectedDeparture.remainingSeats}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#DCE2E3] pt-7">
                  <h2 className="mb-5 text-lg font-bold text-[#14243D]">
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
                    className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                  >
                    {submissionError}
                  </div>
                )}
              </div>
            </section>

            {/* Package summary */}
            <aside className="overflow-hidden rounded-2xl border border-[#DCE2E3] bg-white shadow-sm">
              {tourPackage.image ? (
                <img
                  src={tourPackage.image}
                  alt={tourPackage.name}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-[#E9E5DB]/60 text-sm text-[#53616A]">
                  No package image available
                </div>
              )}

              <div className="space-y-4 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#367F91]">
                    Selected Tour Package
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-[#14243D]">
                    {tourPackage.name}
                  </h2>

                  <p className="mt-1 text-sm text-[#53616A]">
                    {tourPackage.destination}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#DCE2E3] pt-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-[#53616A]">Departure Date</span>
                    <span className="text-right font-medium text-[#14243D]">
                      {selectedDeparture
                        ? formatDate(selectedDeparture.departureDate)
                        : "Not selected"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-[#53616A]">Price Per Person</span>
                    <span className="font-semibold text-[#14243D]">
                      {formatPrice(tourPackage.price, tourPackage.currency)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-[#53616A]">Available Seats</span>
                    <span className="text-right font-medium text-[#14243D]">
                      {selectedDeparture
                        ? selectedDeparture.remainingSeats
                        : "Select a departure"}
                    </span>
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-4 text-sm leading-6 ${
                    isAvailable
                      ? "border-[#B8D9DE] bg-[#EAF2F3] text-[#245E6C]"
                      : "border-[#E8C7C2] bg-[#FCF1EF] text-[#A04438]"
                  }`}
                >
                  {isAvailable
                    ? "This departure is available. Final seat availability will be checked when your request is processed."
                    : "Select an available departure to continue with your booking."}
                </div>

                <div className="border-t border-[#DCE2E3] pt-4">
                  <p className="text-sm font-semibold text-[#14243D]">
                    Booking Policy
                  </p>

                  <p className="mt-2 text-xs leading-5 text-[#53616A]">
                    Submitting this form creates a booking request, not a
                    confirmed reservation. No online payment is collected at
                    this stage. Our booking team will contact you after
                    reviewing your request.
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
