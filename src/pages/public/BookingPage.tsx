
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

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
        ? { specialRequests: values.specialRequests.trim() }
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

  if (isPackageLoading || isDeparturesLoading) {
    return (
      <>
        <Header activePath="/packages" />
        <main className="flex min-h-[70vh] items-center justify-center bg-[#F4F7F7] px-4 py-12">
          <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-10 text-center shadow-xl shadow-[#14243D]/5">
            <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-[#DCE8E9] border-t-[#367F91]" />
            <p className="mt-5 text-sm font-semibold text-[#53616A]">
              Loading booking information...
            </p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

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
        <main className="flex min-h-[70vh] items-center justify-center bg-[#F4F7F7] px-4 py-12">
          <div className="w-full max-w-lg rounded-3xl border border-white bg-white/90 p-8 text-center shadow-xl shadow-[#14243D]/5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2F3] text-[#367F91]">
              <MapPin size={26} />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-[#14243D]">
              Unable to Load Booking Information
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#718087]">
              {errorMessage}
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="rounded-xl bg-[#367F91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2C6979]"
              >
                Try Again
              </button>

              <button
                type="button"
                onClick={() => navigate("/packages")}
                className="rounded-xl border border-[#DCE5E6] bg-[#F4F7F7] px-6 py-3 text-sm font-semibold text-[#263F59] transition hover:bg-[#EAF2F3]"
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
      departure.status === "scheduled" && departure.remainingSeats > 0,
  );

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-[#F4F7F7] px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-8">
          <section className="relative isolate overflow-hidden rounded-3xl bg-[#14243D] p-7 text-white shadow-xl shadow-[#14243D]/10 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#367F91]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[#78B5C0]/15 blur-3xl"
            />

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  navigate(`/packages/${encodeURIComponent(packageId ?? "")}`)
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8D9DE] transition hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to Package Details
              </button>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#78B5C0]">
                TourFlow Reservations
              </p>

              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Complete Your Booking
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-[#D6E0E7] sm:text-base">
                Select your preferred departure date and submit your
                information to request a reservation.
              </p>

              <div className="mt-7 h-1 w-16 rounded-full bg-[#78B5C0]" />
            </div>
          </section>

          <div className="grid items-start gap-7 lg:grid-cols-[1fr_390px]">
            <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl sm:p-8">
              <div className="mb-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91]">
                    <CalendarDays size={21} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#14243D]">
                      Select Your Departure
                    </h2>
                    <p className="mt-1 text-sm text-[#718087]">
                      Choose an available departure date for this tour.
                    </p>
                  </div>
                </div>

                <label
                  htmlFor="departure"
                  className="mb-2 mt-6 block text-sm font-semibold text-[#263F59]"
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
                  className="w-full rounded-xl border border-[#DCE5E6] bg-[#F7F9F9] px-4 py-3.5 text-sm text-[#14243D] outline-none transition focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:bg-[#E9E5DB]/50"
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
                  <p className="mt-3 text-sm text-red-600">
                    This tour package is currently inactive.
                  </p>
                )}

                {tourPackage.isActive && !hasAvailableDepartures && (
                  <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-800">
                    No scheduled departures currently have available seats.
                    Please check again later.
                  </p>
                )}

                {selectedDeparture && (
                  <div className="mt-5 rounded-2xl border border-[#B8D9DE] bg-[#EAF2F3] p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#14243D]">
                      <CheckCircle2 size={18} className="text-[#367F91]" />
                      Selected Departure
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      <div>
                        <p className="text-xs text-[#718087]">Departure</p>
                        <p className="mt-1 text-sm font-semibold text-[#14243D]">
                          {formatDate(selectedDeparture.departureDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#718087]">End Date</p>
                        <p className="mt-1 text-sm font-semibold text-[#14243D]">
                          {formatDate(selectedDeparture.endDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#718087]">Available Seats</p>
                        <p className="mt-1 text-sm font-semibold text-[#14243D]">
                          {selectedDeparture.remainingSeats}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-[#E4EBEC] pt-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91]">
                    <Users size={21} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#14243D]">
                      Your Information
                    </h2>
                    <p className="mt-1 text-sm text-[#718087]">
                      Enter your details to submit your booking request.
                    </p>
                  </div>
                </div>

                <BookingForm
                  onSubmit={handleSubmit}
                  submitting={isCreating}
                />
              </div>

              {submissionError && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                >
                  {submissionError}
                </div>
              )}
            </section>

            <aside className="overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl lg:sticky lg:top-24">
              {tourPackage.image ? (
                <img
                  src={tourPackage.image}
                  alt={tourPackage.name}
                  className="h-56 w-full object-cover"
                />
              ) : (
                <div className="flex h-56 items-center justify-center bg-[#EAF2F3] text-sm text-[#718087]">
                  No package image available
                </div>
              )}

              <div className="space-y-5 p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
                    Selected Tour Package
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-[#14243D]">
                    {tourPackage.name}
                  </h2>
                  <p className="mt-2 flex items-center gap-2 text-sm text-[#718087]">
                    <MapPin size={15} className="text-[#367F91]" />
                    {tourPackage.destination}
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#E4EBEC] pt-5">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-[#718087]">Departure Date</span>
                    <span className="text-right font-semibold text-[#14243D]">
                      {selectedDeparture
                        ? formatDate(selectedDeparture.departureDate)
                        : "Not selected"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-[#718087]">Price Per Person</span>
                    <span className="font-semibold text-[#14243D]">
                      {formatPrice(tourPackage.price, tourPackage.currency)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-[#718087]">Available Seats</span>
                    <span className="text-right font-semibold text-[#14243D]">
                      {selectedDeparture
                        ? selectedDeparture.remainingSeats
                        : "Select a departure"}
                    </span>
                  </div>
                </div>

                <div
                  className={`rounded-2xl border p-4 text-sm leading-6 ${
                    isAvailable
                      ? "border-[#B8D9DE] bg-[#EAF2F3] text-[#245E6C]"
                      : "border-[#E8C7C2] bg-[#FCF1EF] text-[#A04438]"
                  }`}
                >
                  {isAvailable
                    ? "This departure is available. Final seat availability will be checked when your request is processed."
                    : "Select an available departure to continue with your booking."}
                </div>

                <div className="rounded-2xl border border-[#E4EBEC] bg-[#F7F9F9] p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#14243D]">
                    <ShieldCheck size={18} className="text-[#367F91]" />
                    Booking Policy
                  </div>
                  <p className="mt-3 text-xs leading-6 text-[#718087]">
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
