
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Compass, Search, SlidersHorizontal } from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PageContainer from "../../components/ui/PageContainer";
import Pagination from "../../components/ui/Pagination";
import ErrorState from "../../components/feedback/ErrorState";

import PackageSearchBar from "../../features/packages/components/PackageSearchBar";
import FilterPanel, {
  type PackageFilters as UIFilters,
} from "../../features/packages/components/FilterPanel";
import SortSelect, {
  type PackageSortOption,
} from "../../features/packages/components/SortSelect";
import PackageGrid from "../../features/packages/components/PackageGrid";

import usePackages from "../../features/packages/hooks/usePackages";

import type { TourPackage as CardPackage } from "../../features/packages/components/TourPackageCard";
import type { TourPackage as ApiPackage } from "../../features/packages/types/package.types";

const initialFilters: UIFilters = {
  destination: "",
  duration: "",
  minPrice: "",
  maxPrice: "",
};

const PAGE_SIZE = 6;

type ApiPackageWithMongoId = ApiPackage & {
  _id?: string;
};

function getDurationDays(duration: string): number {
  const match = duration.match(/(\d+)\s*Days?/i);
  return match ? Number(match[1]) : 0;
}

function getPackageDuration(start: string, end: string): string {
  const startDate = new Date(`${start.slice(0, 10)}T00:00:00Z`);
  const endDate = new Date(`${end.slice(0, 10)}T00:00:00Z`);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime())
  ) {
    return "Duration not specified";
  }

  const difference = Math.round(
    (endDate.getTime() - startDate.getTime()) /
      (1000 * 60 * 60 * 24),
  );

  const days = Math.max(1, difference + 1);

  return `${days} Days / ${Math.max(0, days - 1)} Nights`;
}

function matchesDuration(
  duration: string,
  selectedDuration: string,
): boolean {
  if (!selectedDuration) return true;

  const days = getDurationDays(duration);

  switch (selectedDuration) {
    case "1-3":
      return days >= 1 && days <= 3;
    case "4-7":
      return days >= 4 && days <= 7;
    case "8-14":
      return days >= 8 && days <= 14;
    case "15+":
      return days >= 15;
    default:
      return true;
  }
}

function mapPackageToCard(item: ApiPackage): CardPackage | null {
  const packageData = item as ApiPackageWithMongoId;

  const packageId =
    typeof packageData.id === "string" && packageData.id.trim()
      ? packageData.id
      : typeof packageData._id === "string" && packageData._id.trim()
        ? packageData._id
        : "";

  if (!packageId) {
    console.error(
      "Package is missing its MongoDB ID:",
      packageData,
    );
    return null;
  }

  return {
    id: packageId,
    title: item.name,
    destination: item.destination,
    duration: getPackageDuration(item.departureDate, item.endDate),
    price: item.price,
    currency: item.currency,
    description: item.shortSummary,
  };
}

function PackagesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const {
    packages: apiPackages,
    isLoading,
    isError,
    refetch,
  } = usePackages({});

  const [search, setSearch] = useState(
    searchParams.get("search") ?? "",
  );

  const [filters, setFilters] = useState<UIFilters>({
    ...initialFilters,
    destination: searchParams.get("destination") ?? "",
  });

  const [sort, setSort] =
    useState<PackageSortOption>("featured");

  const [page, setPage] = useState(1);

  const packages = useMemo(
    () =>
      apiPackages
        .map(mapPackageToCard)
        .filter((item): item is CardPackage => item !== null),
    [apiPackages],
  );

  const destinations = useMemo(
    () => [...new Set(packages.map((item) => item.destination))],
    [packages],
  );

  const filteredPackages = useMemo(() => {
    let result = packages.filter((item) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        item.title.toLowerCase().includes(searchValue) ||
        item.destination.toLowerCase().includes(searchValue) ||
        (item.description ?? "").toLowerCase().includes(searchValue);

      const matchesDestination =
        !filters.destination ||
        item.destination === filters.destination;

      const matchesSelectedDuration = matchesDuration(
        item.duration,
        filters.duration,
      );

      const matchesMinPrice =
        filters.minPrice === "" ||
        item.price >= Number(filters.minPrice);

      const matchesMaxPrice =
        filters.maxPrice === "" ||
        item.price <= Number(filters.maxPrice);

      return (
        matchesSearch &&
        matchesDestination &&
        matchesSelectedDuration &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });

    result = [...result];

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "duration-asc":
        result.sort(
          (a, b) =>
            getDurationDays(a.duration) - getDurationDays(b.duration),
        );
        break;

      case "duration-desc":
        result.sort(
          (a, b) =>
            getDurationDays(b.duration) - getDurationDays(a.duration),
        );
        break;

      case "name-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    return result;
  }, [packages, search, filters, sort]);

  const total = filteredPackages.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const paginatedPackages = filteredPackages.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleFilterChange = (nextFilters: UIFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleReset = () => {
    setSearch("");
    setFilters(initialFilters);
    setSort("featured");
    setPage(1);
  };

  const handleOpenPackage = (packageId: string) => {
    if (!packageId?.trim()) {
      console.error("Cannot open package: package ID is missing.");
      return;
    }

    navigate(`/packages/${encodeURIComponent(packageId)}`);
  };

  const handleBookPackage = (packageId: string) => {
    if (!packageId?.trim()) {
      console.error("Cannot book package: package ID is missing.");
      return;
    }

    navigate(`/packages/${encodeURIComponent(packageId)}/book`);
  };

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
        <section className="relative isolate overflow-hidden bg-[#14243D] px-4 py-16 text-white dark:bg-[#101E32] sm:px-6 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#367F91]/25 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#78B5C0]/15 blur-3xl"
          />

          <PageContainer className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE] backdrop-blur-md">
              <Compass size={15} />
              Explore Pakistan
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Tour Packages
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-[#D6E0E7] sm:text-base">
              Find your next journey through the valleys, mountains,
              and cultural destinations of Pakistan.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-[#78B5C0]" />

            <div className="mt-9 flex flex-wrap gap-3 text-xs font-semibold text-[#D6E0E7]">
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                Discover Destinations
              </span>

              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                Compare Experiences
              </span>

              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                Plan Your Journey
              </span>
            </div>
          </PageContainer>
        </section>

        <PageContainer className="py-9 sm:py-12">
          <div className="space-y-8">
            <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/20 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91] dark:bg-slate-800 dark:text-[#8BCBD5]">
                  <Search size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-[#14243D] dark:text-slate-100">
                    Find Your Tour
                  </h2>

                  <p className="mt-1 text-xs text-[#718087] dark:text-slate-400">
                    Search packages by name or destination.
                  </p>
                </div>
              </div>

              <PackageSearchBar
                value={search}
                onChange={handleSearchChange}
                placeholder="Search by package or destination..."
              />
            </section>

            <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/20 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91] dark:bg-slate-800 dark:text-[#8BCBD5]">
                  <SlidersHorizontal size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-[#14243D] dark:text-slate-100">
                    Refine Your Search
                  </h2>

                  <p className="mt-1 text-xs text-[#718087] dark:text-slate-400">
                    Filter by destination, duration, and price.
                  </p>
                </div>
              </div>

              <FilterPanel
                filters={filters}
                destinations={destinations}
                onChange={handleFilterChange}
                onReset={handleReset}
              />
            </section>

            {isError ? (
              <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-[#14243D]/5 dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/20 sm:p-8">
                <ErrorState
                  title="Unable to load tour packages"
                  description="We couldn't retrieve packages from the server. Please try again."
                  retry={() => {
                    void refetch();
                  }}
                />
              </div>
            ) : (
              <section className="min-w-0 rounded-3xl border border-white/80 bg-white/90 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/20 sm:p-7">
                <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91] dark:text-[#8BCBD5]">
                      Find Your Next Journey
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-[#14243D] dark:text-slate-100">
                      Available Packages
                    </h2>

                    <p className="mt-2 text-sm text-[#718087] dark:text-slate-400">
                      {isLoading
                        ? "Loading packages..."
                        : `${filteredPackages.length} package(s) found`}
                    </p>
                  </div>

                  <div className="w-full sm:max-w-xs">
                    <SortSelect
                      value={sort}
                      onChange={(value) => {
                        setSort(value);
                        setPage(1);
                      }}
                    />
                  </div>
                </div>

                <PackageGrid
                  packages={paginatedPackages}
                  loading={isLoading}
                  onOpen={handleOpenPackage}
                  onBook={handleBookPackage}
                />

                {!isLoading && total > PAGE_SIZE && (
                  <div className="mt-9 border-t border-[#E4EBEC] pt-7 dark:border-slate-700">
                    <Pagination
                      page={currentPage}
                      pageSize={PAGE_SIZE}
                      total={total}
                      onPageChange={setPage}
                    />
                  </div>
                )}
              </section>
            )}
          </div>
        </PageContainer>
      </main>

      <Footer />
    </>
  );
}

export default PackagesPage;
