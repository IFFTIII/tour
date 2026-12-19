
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
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-white/75 bg-white/55 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#367F91]/25 hover:bg-white/70 hover:shadow-2xl hover:shadow-[#14243D]/10 motion-reduce:transform-none dark:border-white/10 dark:bg-[#172B3C]/80 dark:shadow-black/20 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#1C3447] dark:hover:shadow-black/30">
      <div className="pointer-events-none absolute -right-12 -top-12 z-0 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#367F91]/20" />

      <button
        type="button"
        onClick={() => onOpen(tourPackage.id)}
        aria-label={`View ${tourPackage.title} details`}
        className="relative z-10 block aspect-video w-full overflow-hidden bg-[#D6E0E7]/60 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#367F91] dark:bg-[#20394D]"
      >
        {tourPackage.imageUrl && !imageError ? (
          <img
            src={tourPackage.imageUrl}
            alt={`${tourPackage.destination} - ${tourPackage.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#D6E0E7] via-[#E9E5DB] to-[#B8D9DE]/70 dark:from-[#263F59] dark:via-[#20394D] dark:to-[#367F91]/40">
            <svg
              viewBox="0 0 24 24"
              className="h-16 w-16 text-[#367F91]/60 dark:text-[#78B5C0]/70"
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

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#14243D]/55 via-transparent to-[#14243D]/5" />

        <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-xs font-bold text-[#14243D] shadow-lg backdrop-blur-xl dark:border-white/20 dark:bg-[#14243D]/85 dark:text-slate-100">
          {tourPackage.destination}
        </span>
      </button>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#53616A] dark:text-slate-400">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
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
          </span>

          <span>{tourPackage.duration}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(tourPackage.id)}
          className="mb-2 text-left text-lg font-bold leading-snug text-[#14243D] transition-colors duration-200 hover:text-[#367F91] focus-visible:outline-none focus-visible:underline dark:text-slate-100 dark:hover:text-[#78B5C0]"
        >
          {tourPackage.title}
        </button>

        {tourPackage.description && (
          <p className="mb-4 line-clamp-2 text-sm leading-6 text-[#53616A] dark:text-slate-300">
            {tourPackage.description}
          </p>
        )}

        <div className="mt-auto border-t border-white/70 pt-4 dark:border-white/10">
          <div className="mb-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#53616A] dark:text-slate-400">
                Starting from
              </p>

              <p className="mt-1 wrap-break-words text-xl font-bold tracking-tight text-[#14243D] dark:text-slate-100">
                {tourPackage.currency ?? "PKR"} {formattedPrice}
              </p>
            </div>

            <span className="shrink-0 text-xs font-medium text-[#53616A] dark:text-slate-400">
              Per person
            </span>
          </div>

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
