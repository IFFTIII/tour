
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  XCircle,
  Compass,
  ShieldCheck,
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
      <div className="mb-7">
        <button
          type="button"
          onClick={() => navigate("/packages")}
          className="inline-flex items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 text-sm font-semibold text-[#53616A] shadow-sm transition hover:text-[#367F91]"
        >
          <ArrowLeft size={17} />
          Back to Packages
        </button>
      </div>

      <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl">
        {tourPackage.image ? (
          <div className="relative">
            <img
              src={tourPackage.image}
              alt={tourPackage.name}
              className="h-64 w-full object-cover sm:h-linear"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/65 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2 sm:bottom-7 sm:left-8">
              <span className="rounded-full border border-white/20 bg-[#14243D]/70 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                {tourPackage.destination}
              </span>
              <span
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  isAvailable
                    ? "bg-emerald-500/90 text-white"
                    : "bg-red-500/90 text-white"
                }`}
              >
                {isAvailable ? "Available" : "Currently Unavailable"}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center bg-[#EAF2F3] text-[#367F91] sm:h-105">
            <MapPin size={52} />
          </div>
        )}

        <div className="p-6 sm:p-9">
          {!tourPackage.image && (
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-[#B8D9DE] bg-[#EAF2F3] px-4 py-2 text-xs font-bold text-[#367F91]">
                {tourPackage.destination}
              </span>
              <span
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  isAvailable
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {isAvailable ? "Available" : "Currently Unavailable"}
              </span>
            </div>
          )}

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
            {tourPackage.name}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-8 text-[#718087] sm:text-base">
            {tourPackage.shortSummary}
          </p>

          <div className="mt-8 grid gap-5 border-t border-[#E4EBEC] pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91]">
                <CalendarDays size={21} />
              </div>
              <div>
                <p className="text-xs text-[#89969D]">Departure</p>
                <p className="mt-1 text-sm font-semibold text-[#263F59]">
                  {formatDate(tourPackage.departureDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91]">
                <CalendarDays size={21} />
              </div>
              <div>
                <p className="text-xs text-[#89969D]">Return</p>
                <p className="mt-1 text-sm font-semibold text-[#263F59]">
                  {formatDate(tourPackage.endDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91]">
                <Users size={21} />
              </div>
              <div>
                <p className="text-xs text-[#89969D]">Available Seats</p>
                <p className="mt-1 text-sm font-semibold text-[#263F59]">
                  {tourPackage.remainingSeats} / {tourPackage.capacity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="min-w-0 space-y-7 lg:col-span-2">
          <section className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-[#14243D]/5 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
              Get to Know the Journey
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#14243D]">
              About This Tour
            </h2>
            <p className="mt-5 whitespace-pre-line text-sm leading-8 text-[#53616A] sm:text-base">
              {tourPackage.description}
            </p>
          </section>

          <section className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-[#14243D]/5 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
              Your Experience
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#14243D]">
              Tour Itinerary
            </h2>

            {tourPackage.itinerary.length > 0 ? (
              <div className="mt-8 space-y-8">
                {tourPackage.itinerary.map((day, index) => (
                  <div key={day.day} className="relative flex gap-4">
                    {index !== tourPackage.itinerary.length - 1 && (
                      <div className="absolute left-5 top-11 h-[calc(100%+2rem)] w-px bg-[#DCE5E6]" />
                    )}

                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8D9DE] bg-[#EAF2F3] text-sm font-bold text-[#367F91]">
                      {day.day}
                    </div>

                    <div className="min-w-0 flex-1 pb-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#367F91]">
                        Day {day.day}
                      </p>
                      <h3 className="mt-2 font-bold text-[#14243D]">
                        {day.title}
                      </h3>
                      <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#718087]">
                        {day.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm leading-7 text-[#718087]">
                The itinerary has not been added yet.
              </p>
            )}
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-[#14243D]/5">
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
                  <li className="text-sm text-[#89969D]">
                    No inclusions listed.
                  </li>
                )}
              </ul>
            </section>

            <section className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-[#14243D]/5">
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
                  <li className="text-sm text-[#89969D]">
                    No exclusions listed.
                  </li>
                )}
              </ul>
            </section>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-white/80 bg-white/90 p-6 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl lg:sticky lg:top-24">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91]">
            <Compass size={23} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
            Reserve Your Experience
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-[#14243D]">
            {formatPrice(tourPackage.price, tourPackage.currency)}
          </p>
          <p className="mt-1 text-xs text-[#89969D]">Per traveller</p>

          <div className="my-6 space-y-4 border-y border-[#E4EBEC] py-5">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#718087]">
                <CalendarDays size={17} className="text-[#367F91]" />
                Departure
              </span>
              <span className="text-right font-semibold text-[#263F59]">
                {formatDate(tourPackage.departureDate)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#718087]">
                <Clock size={17} className="text-[#367F91]" />
                Return
              </span>
              <span className="text-right font-semibold text-[#263F59]">
                {formatDate(tourPackage.endDate)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#718087]">
                <Users size={17} className="text-[#367F91]" />
                Seats Left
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

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#B8D9DE] bg-[#EAF2F3] p-4">
            <ShieldCheck
              size={19}
              className="mt-0.5 shrink-0 text-[#367F91]"
            />
            <p className="text-xs leading-6 text-[#53616A]">
              Submit your booking request. Our team will contact you to confirm
              the details. No online payment is collected at this stage.
            </p>
          </div>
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

      <main className="min-h-screen bg-[#F4F7F7] px-4 py-10 sm:px-6 lg:px-8">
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
