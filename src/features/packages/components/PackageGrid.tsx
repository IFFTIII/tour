
import type { ReactNode } from "react";

import EmptyState from "../../../components/feedback/EmptyState";
import Skeleton from "../../../components/feedback/Skeleton";

import TourPackageCard, {
  type TourPackage,
} from "./TourPackageCard";

interface PackageGridProps {
  packages: TourPackage[];
  loading?: boolean;
  empty?: ReactNode;
  onOpen: (packageId: string) => void;
  onBook: (packageId: string) => void;
}

function PackageGrid({
  packages,
  loading = false,
  empty,
  onOpen,
  onBook,
}: PackageGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`package-skeleton-${index}`}
            className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/55 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/70 dark:shadow-black/20"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#78B5C0]/15 blur-3xl" />

            <Skeleton
              variant="rectangular"
              className="aspect-video w-full"
            />

            <div className="relative space-y-4 border-t border-white/60 p-5 dark:border-white/10">
              <Skeleton variant="text" className="h-3 w-1/3" />
              <Skeleton variant="text" className="h-6 w-3/4" />
              <Skeleton variant="text" className="h-4 w-full" />
              <Skeleton variant="text" className="h-4 w-1/2" />
              <Skeleton
                variant="rectangular"
                className="h-10 w-full rounded-xl"
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (packages.length === 0) {
    return (
      empty ?? (
        <div className="rounded-3xl border border-white/70 bg-white/55 p-6 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/75 dark:shadow-black/20">
          <EmptyState
            title="No tour packages found"
            description="There are currently no tour packages available. Please check again later or try changing your search filters."
          />
        </div>
      )
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {packages.map((tourPackage) => (
        <TourPackageCard
          key={tourPackage.id}
          package={tourPackage}
          onOpen={onOpen}
          onBook={onBook}
        />
      ))}
    </div>
  );
}

export default PackageGrid;
