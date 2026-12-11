
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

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

// Supports both normalized API IDs and MongoDB _id values.
function mapPackageToCard(
  item: ApiPackage,
): CardPackage | null {
  const packageData = item as ApiPackageWithMongoId;

  const packageId =
    typeof packageData.id === "string" && packageData.id.trim()
      ? packageData.id
      : typeof packageData._id === "string" &&
          packageData._id.trim()
        ? packageData._id
        : "";

  // Never render a package card without a valid ID.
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
    duration: getPackageDuration(
      item.departureDate,
      item.endDate,
    ),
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

  // Convert API packages into card format.
  const packages = useMemo(
    () =>
      apiPackages
        .map(mapPackageToCard)
        .filter(
          (item): item is CardPackage => item !== null,
        ),
    [apiPackages],
  );

  // Extract available destinations.
  const destinations = useMemo(
    () => [...new Set(packages.map((item) => item.destination))],
    [packages],
  );

  // Search, filter and sort packages.
  const filteredPackages = useMemo(() => {
    let result = packages.filter((item) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        item.title.toLowerCase().includes(searchValue) ||
        item.destination.toLowerCase().includes(searchValue) ||
        (item.description ?? "")
          .toLowerCase()
          .includes(searchValue);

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
            getDurationDays(a.duration) -
            getDurationDays(b.duration),
        );
        break;

      case "duration-desc":
        result.sort(
          (a, b) =>
            getDurationDays(b.duration) -
            getDurationDays(a.duration),
        );
        break;

      case "name-asc":
        result.sort((a, b) =>
          a.title.localeCompare(b.title),
        );
        break;

      default:
        break;
    }

    return result;
  }, [packages, search, filters, sort]);

  // Pagination.
  const total = filteredPackages.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const paginatedPackages = filteredPackages.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Filter handlers.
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

  // Open package details.
  const handleOpenPackage = (packageId: string) => {
    if (!packageId?.trim()) {
      console.error("Cannot open package: package ID is missing.");
      return;
    }

    navigate(`/packages/${encodeURIComponent(packageId)}`);
  };

  // Open booking form.
  const handleBookPackage = (packageId: string) => {
    if (!packageId?.trim()) {
      console.error("Cannot book package: package ID is missing.");
      return;
    }

    navigate(
      `/packages/${encodeURIComponent(packageId)}/book`,
    );
  };

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-slate-50">
        {/* Hero section */}
        <section className="bg-linear-to-r from-blue-950 to-blue-800 px-4 py-14 text-white sm:px-6 lg:py-16">
          <PageContainer>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Explore Pakistan
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Tour Packages
            </h1>

            <p className="mt-3 max-w-2xl leading-7 text-blue-100">
              Find your next journey through the valleys, mountains,
              and cultural destinations of Pakistan.
            </p>
          </PageContainer>
        </section>

        <PageContainer className="py-8 sm:py-10 lg:py-12">
          <div className="space-y-8">
            {/* Search */}
            <PackageSearchBar
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by package or destination..."
            />

            {/* Filters */}
            <FilterPanel
              filters={filters}
              destinations={destinations}
              onChange={handleFilterChange}
              onReset={handleReset}
            />

            {isError ? (
              <ErrorState
                title="Unable to load tour packages"
                description="We couldn't retrieve packages from the server. Please try again."
                retry={() => {
                  void refetch();
                }}
              />
            ) : (
              <section className="min-w-0">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      Available Packages
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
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

                {/* Package cards */}
                <PackageGrid
                  packages={paginatedPackages}
                  loading={isLoading}
                  onOpen={handleOpenPackage}
                  onBook={handleBookPackage}
                />

                {/* Pagination */}
                {!isLoading && total > PAGE_SIZE && (
                  <div className="mt-8">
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
