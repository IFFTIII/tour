
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  XCircle,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Button from "../../components/ui/Button";
import Skeleton from "../../components/feedback/Skeleton";
import ErrorState from "../../components/feedback/ErrorState";

import usePublicPackage from "../../features/packages/hooks/usePublicPackage";

import type { TourPackage } from "../../features/packages/types/package.types";

function formatDate(date: string): string {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not specified";
  }

  return parsedDate.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatPrice(price: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    return `${currency} ${price.toLocaleString("en-PK")}`;
  }
}

function PackageDetailsContent({
  tourPackage,
}: {
  tourPackage: TourPackage;
}) {
  const navigate = useNavigate();

  const packageId = tourPackage.id || "";

  const isAvailable =
    tourPackage.isActive && tourPackage.remainingSeats > 0;

  const canBook = isAvailable && Boolean(packageId);

  const handleBookNow = () => {
    if (!canBook) return;

    navigate(`/packages/${encodeURIComponent(packageId)}/book`);
  };

  return (
    <>
      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigate("/packages")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#53616A] transition-colors hover:text-[#367F91]"
        >
          <ArrowLeft size={17} />
          Back to Packages
        </button>
      </div>

      {/* Package image and heading */}
      <section className="overflow-hidden rounded-3xl border border-[#DCE2E3] bg-white shadow-sm">
        {tourPackage.image ? (
          <div className="relative">
            <img
              src={tourPackage.image}
              alt={tourPackage.name}
              className="h-64 w-full object-cover sm:h-96"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/45 via-transparent to-transparent" />
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center bg-[#EAF2F3] text-[#367F91] sm:h-96">
            <MapPin size={48} />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#B8D9DE] bg-[#EAF2F3] px-3 py-1 text-xs font-bold text-[#367F91]">
              {tourPackage.destination}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isAvailable
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {isAvailable ? "Available" : "Currently Unavailable"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
            {tourPackage.name}
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-8 text-[#53616A]">
            {tourPackage.shortSummary}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#DCE2E3] pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3]">
                <CalendarDays className="text-[#367F91]" size={21} />
              </div>
              <div>
                <p className="text-xs text-[#7B898F]">Departure</p>
                <p className="mt-1 text-sm font-semibold text-[#263F59]">
                  {formatDate(tourPackage.departureDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3]">
                <CalendarDays className="text-[#367F91]" size={21} />
              </div>
              <div>
                <p className="text-xs text-[#7B898F]">Return</p>
                <p className="mt-1 text-sm font-semibold text-[#263F59]">
                  {formatDate(tourPackage.endDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3]">
                <Users className="text-[#367F91]" size={21} />
              </div>
              <div>
                <p className="text-xs text-[#7B898F]">Available Seats</p>
                <p className="mt-1 text-sm font-semibold text-[#263F59]">
                  {tourPackage.remainingSeats} / {tourPackage.capacity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description and booking summary */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="min-w-0 space-y-8 lg:col-span-2">
          {/* Description */}
          <section className="rounded-2xl border border-[#DCE2E3] bg-white p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
              Get to know the journey
            </p>

            <h2 className="mt-2 text-xl font-bold text-[#14243D]">
              About This Tour
            </h2>

            <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#53616A]">
              {tourPackage.description}
            </p>
          </section>

          {/* Itinerary */}
          <section className="rounded-2xl border border-[#DCE2E3] bg-white p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
              Your experience
            </p>

            <h2 className="mt-2 text-xl font-bold text-[#14243D]">
              Tour Itinerary
            </h2>

            {tourPackage.itinerary.length > 0 ? (
              <div className="mt-7 space-y-7">
                {tourPackage.itinerary.map((day, index) => (
                  <div key={day.day} className="relative flex gap-4">
                    {index !== tourPackage.itinerary.length - 1 && (
                      <div className="absolute left-5 top-11 h-[calc(100%+1.75rem)] w-px bg-[#DCE2E3]" />
                    )}

                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B8D9DE] bg-[#EAF2F3] text-sm font-bold text-[#367F91]">
                      {day.day}
                    </div>

                    <div className="min-w-0 flex-1 pb-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#367F91]">
                        Day {day.day}
                      </p>

                      <h3 className="mt-1 font-bold text-[#14243D]">
                        {day.title}
                      </h3>

                      <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#53616A]">
                        {day.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-7 text-[#53616A]">
                The itinerary has not been added yet.
              </p>
            )}
          </section>

          {/* Inclusions and exclusions */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-[#DCE2E3] bg-white p-6">
              <h2 className="flex items-center gap-2 font-bold text-[#14243D]">
                <CheckCircle2 className="text-emerald-600" size={20} />
                What's Included
              </h2>

              <ul className="mt-5 space-y-3">
                {tourPackage.inclusions.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#53616A]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-emerald-600"
                    />
                    {item}
                  </li>
                ))}

                {tourPackage.inclusions.length === 0 && (
                  <li className="text-sm text-[#7B898F]">
                    No inclusions listed.
                  </li>
                )}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#DCE2E3] bg-white p-6">
              <h2 className="flex items-center gap-2 font-bold text-[#14243D]">
                <XCircle className="text-red-500" size={20} />
                What's Excluded
              </h2>

              <ul className="mt-5 space-y-3">
                {tourPackage.exclusions.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#53616A]"
                  >
                    <XCircle
                      size={16}
                      className="mt-1 shrink-0 text-red-500"
                    />
                    {item}
                  </li>
                ))}

                {tourPackage.exclusions.length === 0 && (
                  <li className="text-sm text-[#7B898F]">
                    No exclusions listed.
                  </li>
                )}
              </ul>
            </section>
          </div>
        </div>

        {/* Booking card */}
        <aside className="h-fit rounded-2xl border border-[#DCE2E3] bg-white p-6 shadow-sm lg:sticky lg:top-6">
          <p className="text-sm font-medium text-[#53616A]">
            Tour Price
          </p>

          <p className="mt-2 text-3xl font-bold tracking-tight text-[#14243D]">
            {formatPrice(tourPackage.price, tourPackage.currency)}
          </p>

          <p className="mt-1 text-xs text-[#7B898F]">
            Per traveller
          </p>

          <div className="my-6 space-y-4 border-y border-[#DCE2E3] py-5">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#53616A]">
                <CalendarDays size={17} className="text-[#367F91]" />
                Departure
              </span>
              <span className="text-right font-semibold text-[#263F59]">
                {formatDate(tourPackage.departureDate)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#53616A]">
                <Clock size={17} className="text-[#367F91]" />
                Return
              </span>
              <span className="text-right font-semibold text-[#263F59]">
                {formatDate(tourPackage.endDate)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#53616A]">
                <Users size={17} className="text-[#367F91]" />
                Seats left
              </span>
              <span className="font-semibold text-[#263F59]">
                {tourPackage.remainingSeats}
              </span>
            </div>
          </div>

          <Button block disabled={!canBook} onClick={handleBookNow}>
            {isAvailable
              ? packageId
                ? "Book Now"
                : "Package ID Unavailable"
              : "Not Available"}
          </Button>

          <p className="mt-4 text-center text-xs leading-6 text-[#7B898F]">
            Submit your booking request. Our team will contact you to confirm
            the details.
          </p>
        </aside>
      </div>
    </>
  );
}

function PackageDetailsPage() {
  const { packageId } = useParams<{ packageId: string }>();

  const {
    data: tourPackage,
    isLoading,
    isError,
    refetch,
  } = usePublicPackage(packageId ?? "");

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-[#FAF9F5] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {isLoading && (
            <div className="space-y-6">
              <Skeleton variant="rectangular" className="h-10 w-48" />
              <Skeleton variant="card" className="h-96" />
              <Skeleton variant="card" className="h-64" />
            </div>
          )}

          {!isLoading && (isError || !tourPackage) && (
            <ErrorState
              title="Unable to load tour package"
              description="This package could not be found or is currently unavailable. Please try again."
              retry={() => {
                void refetch();
              }}
            />
          )}

          {!isLoading && !isError && tourPackage && (
            <PackageDetailsContent tourPackage={tourPackage} />
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default PackageDetailsPage;
