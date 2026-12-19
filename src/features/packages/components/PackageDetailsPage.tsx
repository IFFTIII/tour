
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import ImageGallery, {
  type GalleryImage,
} from "../../../features/packages/components/ImageGallery";

import PackageSummary, {
  type PackageSummaryData,
} from "../../../features/packages/components/PackageSummary";

import ItineraryDisplay from "../../../features/packages/components/ItineraryDisplay";
import type { PackageItineraryDay } from "../../../features/packages/types/package.types";

import InclusionsList from "../../../features/packages/components/InclusionsList";
import ExclusionsList from "../../../features/packages/components/ExclusionsList";

import Availability, {
  type DepartureOption,
} from "../../../features/packages/components/Availability";

import usePackage from "../../../features/packages/hooks/usePackage";

interface PackageDetailsData extends PackageSummaryData {
  category: string;
  groupSize: string;
  highlights: string[];
  images: GalleryImage[];
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  departures: DepartureOption[];
}

function PackageDetailsPage() {
  const { packageId } = useParams<{ packageId: string }>();
  const navigate = useNavigate();

  const [selectedDepartureId, setSelectedDepartureId] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");

  const {
    data: packageData,
    isLoading,
    isError,
    refetch,
  } = usePackage(packageId ?? "");

  if (isLoading) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-[#E9E5DB] via-[#DCE2E3] to-[#D6E0E7] px-4 py-10 dark:from-[#101D2B] dark:via-[#172B3C] dark:to-[#1C3446] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="h-12 animate-pulse rounded-2xl border border-white/70 bg-white/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5" />

          <div className="h-80 animate-pulse rounded-3xl border border-white/70 bg-white/45 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5" />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <div className="h-64 animate-pulse rounded-2xl border border-white/70 bg-white/45 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5" />
              <div className="h-56 animate-pulse rounded-2xl border border-white/70 bg-white/45 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5" />
            </div>

            <div className="h-80 animate-pulse rounded-2xl border border-white/70 bg-white/45 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5" />
          </div>
        </div>
      </main>
    );
  }

  if (isError || !packageData || !packageId) {
    return (
      <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-linear-to-br from-[#E9E5DB] via-[#DCE2E3] to-[#D6E0E7] px-4 py-20 dark:from-[#101D2B] dark:via-[#172B3C] dark:to-[#1C3446]">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#78B5C0]/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#263F59]/10 blur-3xl dark:bg-[#78B5C0]/10" />

        <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/70 bg-white/55 p-8 text-center shadow-2xl shadow-[#14243D]/10 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/80 dark:shadow-black/20 sm:p-12">
          <div className="relative z-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#367F91]/20 bg-[#367F91]/10 dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20">
              <svg
                className="h-8 w-8 text-[#367F91] dark:text-[#78B5C0]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.5 9.5a3 3 0 0 1 5.7 1.2c0 2-3.2 2.3-3.2 4.3m0 3h.01M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Z"
                />
              </svg>
            </div>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
              Tour Package Not Found
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#53616A] dark:text-slate-400">
              This package may have been removed or is no longer available.
              Please explore our available tour packages.
            </p>

            {isError && (
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-5 rounded-xl border border-[#367F91]/30 bg-white/60 px-5 py-2.5 text-sm font-semibold text-[#367F91] transition hover:bg-white/80 dark:border-[#78B5C0]/30 dark:bg-white/5 dark:text-[#78B5C0] dark:hover:bg-white/10"
              >
                Try Again
              </button>
            )}

            <div>
              <Link
                to="/packages"
                className="mt-7 inline-flex items-center justify-center rounded-xl bg-linear-to-r from-[#263F59] to-[#367F91] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#14243D]/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#172B3C]"
              >
                Browse Tour Packages
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Convert the API package response into the display component structure.
  const tourPackage: PackageDetailsData = {
    id: packageData.id,
    title: packageData.name,
    destination: packageData.destination,
    duration: "",
    price: packageData.price,
    currency: packageData.currency,
    description: packageData.description,

    category: "Tour Package",
    groupSize: `${packageData.capacity} People`,
    highlights: [],

    images: packageData.image
      ? [
          {
            id: `${packageData.id}-image`,
            url: packageData.image,
            alt: `${packageData.name} package image`,
          },
        ]
      : [],

    itinerary: (packageData.itinerary ?? []).map((item, index) => ({
      id: `day-${index + 1}`,
      day: index + 1,
      title: item.title,
      description: item.description,
      activities: [],
      overnight: "",
    })),

    inclusions: packageData.inclusions ?? [],
    exclusions: packageData.exclusions ?? [],
    departures: [],
  };

  const handleBooking = (departure: DepartureOption) => {
    setSelectedDepartureId(departure.id);

    setBookingMessage(
      `You selected ${departure.date}. Booking availability will be confirmed during the booking process.`
    );
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-[#E9E5DB] via-[#DCE2E3] to-[#D6E0E7] dark:from-[#101D2B] dark:via-[#172B3C] dark:to-[#1C3446]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-[#78B5C0]/15 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 top-175 h-96 w-96 rounded-full bg-[#263F59]/10 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#367F91]/10 blur-3xl" />

      {/* Breadcrumb */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/70 bg-white/45 px-4 py-3 text-sm text-[#53616A] shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/65 dark:text-slate-400 dark:shadow-black/10"
        >
          <Link
            to="/"
            className="font-medium transition-colors hover:text-[#367F91] dark:hover:text-[#78B5C0]"
          >
            Home
          </Link>

          <span aria-hidden="true" className="text-[#AAB8BE] dark:text-slate-600">
            /
          </span>

          <Link
            to="/packages"
            className="font-medium transition-colors hover:text-[#367F91] dark:hover:text-[#78B5C0]"
          >
            Packages
          </Link>

          <span aria-hidden="true" className="text-[#AAB8BE] dark:text-slate-600">
            /
          </span>

          <span className="min-w-0 wrap-break-word font-semibold text-[#14243D] dark:text-slate-100">
            {tourPackage.title}
          </span>
        </nav>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Image Gallery */}
        {tourPackage.images.length > 0 ? (
          <ImageGallery
            images={tourPackage.images}
            title={`${tourPackage.title} gallery`}
          />
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-3xl border border-white/70 bg-white/40 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/55 dark:shadow-black/10">
            <div className="text-center">
              <svg
                className="mx-auto h-12 w-12 text-[#367F91]/60 dark:text-[#78B5C0]/70"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="2"
                />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>

              <p className="mt-3 text-sm font-medium text-[#53616A] dark:text-slate-400">
                No package images available
              </p>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Package Information */}
          <div className="min-w-0 space-y-8 lg:col-span-2">
            <PackageSummary
              package={tourPackage}
              onBook={() => {
                document
                  .getElementById("package-availability")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {tourPackage.itinerary.length > 0 && (
              <ItineraryDisplay days={tourPackage.itinerary} />
            )}

            <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
              <InclusionsList items={tourPackage.inclusions} />
              <ExclusionsList items={tourPackage.exclusions} />
            </div>
          </div>

          {/* Booking / Availability Sidebar */}
          <aside
            id="package-availability"
            className="min-w-0 space-y-4 lg:sticky lg:top-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/75 dark:shadow-black/20">
              <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
                Departure Availability
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#53616A] dark:text-slate-400">
                Departure schedules and seat availability will be displayed
                here once connected to the departures service.
              </p>

              {tourPackage.departures.length > 0 ? (
                <Availability
                  departures={tourPackage.departures}
                  selectedDepartureId={selectedDepartureId}
                  onDepartureChange={setSelectedDepartureId}
                  onBook={handleBooking}
                />
              ) : (
                <p className="mt-4 rounded-xl border border-[#367F91]/20 bg-[#367F91]/5 px-4 py-3 text-sm text-[#263F59] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-slate-300">
                  No departure schedules are currently available for this
                  package.
                </p>
              )}
            </div>

            {/* Booking Feedback */}
            {bookingMessage && (
              <div
                className="relative overflow-hidden rounded-2xl border border-[#367F91]/25 bg-white/60 p-4 text-sm leading-6 text-[#263F59] shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-[#78B5C0]/25 dark:bg-[#172B3C]/75 dark:text-slate-200 dark:shadow-black/15"
                role="status"
              >
                {bookingMessage}
              </div>
            )}

            {/* Assistance Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:border-white/90 hover:bg-white/65 hover:shadow-2xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-[#172B3C]/75 dark:shadow-black/20 dark:hover:border-white/20 dark:hover:bg-[#20394D]/90 dark:hover:shadow-black/30">
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#78B5C0]/20 blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20">
                    <svg
                      className="h-5 w-5 text-[#367F91] dark:text-[#78B5C0]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z"
                      />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>

                  <p className="text-sm font-bold text-[#14243D] dark:text-slate-100">
                    Need assistance?
                  </p>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#53616A] dark:text-slate-400">
                  Contact our team for customized tour arrangements and
                  departure information.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/packages")}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#367F91] transition-colors hover:text-[#14243D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 dark:text-[#78B5C0] dark:hover:text-white dark:focus-visible:ring-offset-[#172B3C]"
                >
                  Explore more packages

                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6 6 6-6 6"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default PackageDetailsPage;
