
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

import usePackage from "../../features/packages/hooks/usePackage";

import type { TourPackage } from "../../features/packages/types/package.types";

type TourPackageWithMongoId = TourPackage & {
  _id?: string;
};

function getPackageId(tourPackage: TourPackageWithMongoId): string {
  return tourPackage.id || tourPackage._id || "";
}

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

  const packageId = getPackageId(
    tourPackage as TourPackageWithMongoId,
  );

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
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Packages
        </button>
      </div>

      {/* Package image and heading */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {tourPackage.image ? (
          <img
            src={tourPackage.image}
            alt={tourPackage.name}
            className="h-64 w-full object-cover sm:h-96"
          />
        ) : (
          <div className="flex h-64 items-center justify-center bg-slate-100 text-slate-400 sm:h-96">
            <MapPin size={48} />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {tourPackage.destination}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isAvailable
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {isAvailable ? "Available" : "Currently Unavailable"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            {tourPackage.name}
          </h1>

          <p className="mt-3 text-base leading-7 text-slate-600">
            {tourPackage.shortSummary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <CalendarDays className="text-blue-600" size={21} />
              <div>
                <p className="text-xs text-slate-500">Departure</p>
                <p className="text-sm font-semibold text-slate-800">
                  {formatDate(tourPackage.departureDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="text-blue-600" size={21} />
              <div>
                <p className="text-xs text-slate-500">Return</p>
                <p className="text-sm font-semibold text-slate-800">
                  {formatDate(tourPackage.endDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Users className="text-blue-600" size={21} />
              <div>
                <p className="text-xs text-slate-500">Available Seats</p>
                <p className="text-sm font-semibold text-slate-800">
                  {tourPackage.remainingSeats} / {tourPackage.capacity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description and booking summary */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Description */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">
              About This Tour
            </h2>

            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
              {tourPackage.description}
            </p>
          </section>

          {/* Itinerary */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Tour Itinerary
            </h2>

            {tourPackage.itinerary.length > 0 ? (
              <div className="mt-6 space-y-6">
                {tourPackage.itinerary.map((day) => (
                  <div key={day.day} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                      {day.day}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {day.title}
                      </h3>

                      <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                        {day.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">
                The itinerary has not been added yet.
              </p>
            )}
          </section>

          {/* Inclusions and exclusions */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 font-bold text-slate-900">
                <CheckCircle2 className="text-green-600" size={20} />
                What's Included
              </h2>

              <ul className="mt-4 space-y-3">
                {tourPackage.inclusions.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-green-600"
                    />
                    {item}
                  </li>
                ))}

                {tourPackage.inclusions.length === 0 && (
                  <li className="text-sm text-slate-500">
                    No inclusions listed.
                  </li>
                )}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 font-bold text-slate-900">
                <XCircle className="text-red-500" size={20} />
                What's Excluded
              </h2>

              <ul className="mt-4 space-y-3">
                {tourPackage.exclusions.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex gap-2 text-sm text-slate-600"
                  >
                    <XCircle
                      size={16}
                      className="mt-0.5 shrink-0 text-red-500"
                    />
                    {item}
                  </li>
                ))}

                {tourPackage.exclusions.length === 0 && (
                  <li className="text-sm text-slate-500">
                    No exclusions listed.
                  </li>
                )}
              </ul>
            </section>
          </div>
        </div>

        {/* Booking card */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-6">
          <p className="text-sm text-slate-500">Tour Price</p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {formatPrice(tourPackage.price, tourPackage.currency)}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Per traveller
          </p>

          <div className="my-6 space-y-4 border-y border-slate-100 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-500">
                <CalendarDays size={17} />
                Departure
              </span>
              <span className="font-medium text-slate-800">
                {formatDate(tourPackage.departureDate)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-500">
                <Clock size={17} />
                Return
              </span>
              <span className="font-medium text-slate-800">
                {formatDate(tourPackage.endDate)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-500">
                <Users size={17} />
                Seats left
              </span>
              <span className="font-medium text-slate-800">
                {tourPackage.remainingSeats}
              </span>
            </div>
          </div>

          <Button
            block
            disabled={!canBook}
            onClick={handleBookNow}
          >
            {isAvailable
              ? packageId
                ? "Book Now"
                : "Package ID Unavailable"
              : "Not Available"}
          </Button>

          <p className="mt-3 text-center text-xs leading-5 text-slate-500">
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
  } = usePackage(packageId ?? "");

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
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
