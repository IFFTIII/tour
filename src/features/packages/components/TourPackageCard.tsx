
import { useState } from "react";
import Button from "../../../components/ui/Button";

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: number;
  currency?: string;
  imageUrl?: string;
  description?: string;
}

interface TourPackageCardProps {
  package: TourPackage;
  onOpen: (packageId: string) => void;
  onBook: (packageId: string) => void;
}

function TourPackageCard({
  package: tourPackage,
  onOpen,
  onBook,
}: TourPackageCardProps) {
  const [imageError, setImageError] = useState(false);

  const formattedPrice = new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
  }).format(tourPackage.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none">

      {/* Package Image */}
      <button
        type="button"
        onClick={() => onOpen(tourPackage.id)}
        aria-label={`View ${tourPackage.title} details`}
        className="relative block aspect-16/10 w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
      >
        {tourPackage.imageUrl && !imageError ? (
          <img
            src={tourPackage.imageUrl}
            alt={`${tourPackage.destination} - ${tourPackage.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-blue-100 to-teal-50">
            <svg
              viewBox="0 0 24 24"
              className="h-16 w-16 text-blue-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m3 19 6-10 4 6 3-4 5 8H3Z" />
              <path d="m8 19 4-6 4 6" />
              <path d="M9 5 12 2l3 3" />
            </svg>
          </div>
        )}

        {/* Destination */}
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
          {tourPackage.destination}
        </span>
      </button>

      {/* Package Information */}
      <div className="flex flex-1 flex-col p-5">

        {/* Duration */}
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>

          <span>{tourPackage.duration}</span>
        </div>

        {/* Title */}
        <button
          type="button"
          onClick={() => onOpen(tourPackage.id)}
          className="mb-2 text-left text-lg font-bold leading-snug text-slate-900 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:underline"
        >
          {tourPackage.title}
        </button>

        {/* Description */}
        {tourPackage.description && (
          <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-500">
            {tourPackage.description}
          </p>
        )}

        {/* Price and Actions */}
        <div className="mt-auto border-t border-slate-100 pt-4">
          <div className="mb-4 flex items-end justify-between gap-2">
            <div>
              <p className="text-xs text-slate-500">
                Starting from
              </p>

              <p className="mt-1 text-xl font-bold text-blue-950">
                {tourPackage.currency ?? "PKR"} {formattedPrice}
              </p>
            </div>

            <span className="text-xs text-slate-400">
              Per person
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => onOpen(tourPackage.id)}
              className="flex-1"
            >
              Details
            </Button>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => onBook(tourPackage.id)}
              className="flex-1"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TourPackageCard;
