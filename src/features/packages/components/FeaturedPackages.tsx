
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
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative mb-8 overflow-hidden rounded-3xl border border-white/70 bg-white/45 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/20 sm:p-6">
          <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#78B5C0]/15 blur-3xl dark:bg-[#78B5C0]/10" />

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#78B5C0] sm:text-sm">
                Explore Pakistan
              </p>

              <h2 className="text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
                {title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#53616A] dark:text-slate-400 sm:text-base">
                {description}
              </p>
            </div>

            <Link
              to={viewAllHref}
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/80 bg-white/60 px-4 py-3 text-sm font-semibold text-[#263F59] shadow-md shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#78B5C0] hover:bg-white/85 hover:text-[#367F91] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-200 dark:shadow-black/10 dark:hover:border-[#78B5C0]/50 dark:hover:bg-slate-800 dark:hover:text-[#A9D2DB] dark:focus-visible:ring-offset-slate-950"
            >
              View all packages

              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
        </div>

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
