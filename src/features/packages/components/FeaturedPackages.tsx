import { Link } from "react-router-dom";

import PackageGrid from "./PackageGrid";
import type { TourPackage } from "./TourPackageCard";

interface FeaturedPackagesProps {
  packages: TourPackage[];
  loading?: boolean;
  title?: string;
  description?: string;
  viewAllHref?: string;
  onOpen: (packageId: string) => void;
  onBook: (packageId: string) => void;
}

function FeaturedPackages({
  packages,
  loading = false,
  title = "Featured Tour Packages",
  description = "Discover some of our most popular travel experiences across Pakistan.",
  viewAllHref = "/packages",
  onOpen,
  onBook,
}: FeaturedPackagesProps) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-teal-600">
              Explore Pakistan
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
              {description}
            </p>
          </div>

          <Link
            to={viewAllHref}
            className="
              inline-flex shrink-0 items-center gap-2 rounded-lg
              text-sm font-semibold text-blue-600 transition-colors
              hover:text-blue-800 focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-blue-500
              focus-visible:ring-offset-4
            "
          >
            View all packages

            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* Featured Package Cards */}
        <PackageGrid
          packages={packages}
          loading={loading}
          onOpen={onOpen}
          onBook={onBook}
        />
      </div>
    </section>
  );
}

export default FeaturedPackages;