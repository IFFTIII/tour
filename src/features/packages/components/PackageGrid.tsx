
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
  // Loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`package-skeleton-${index}`}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <Skeleton
              variant="rectangular"
              className="aspect-16/10 w-full"
            />

            <div className="space-y-4 p-5">
              <Skeleton variant="text" className="h-3 w-1/3" />
              <Skeleton variant="text" className="h-6 w-3/4" />
              <Skeleton variant="text" className="h-4 w-full" />
              <Skeleton variant="text" className="h-4 w-1/2" />
              <Skeleton
                variant="rectangular"
                className="h-10 w-full"
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state
  if (packages.length === 0) {
    return (
      empty ?? (
        <EmptyState
          title="No tour packages found"
          description="There are currently no tour packages available. Please check again later or try changing your search filters."
        />
      )
    );
  }

  // Packages grid
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
