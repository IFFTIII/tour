
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PageContainer from "../../components/ui/PageContainer";
import Pagination from "../../components/ui/Pagination";

import PackageSearchBar from "../../features/packages/components/PackageSearchBar";
import FilterPanel, {
  type PackageFilters,
} from "../../features/packages/components/FilterPanel";
import SortSelect, {
  type PackageSortOption,
} from "../../features/packages/components/SortSelect";
import PackageGrid from "../../features/packages/components/PackageGrid";
import type { TourPackage } from "../../features/packages/components/TourPackageCard";

const packages: TourPackage[] = [
  {
    id: "hunza-001",
    title: "Hunza Valley Adventure",
    destination: "Hunza",
    duration: "5 Days / 4 Nights",
    price: 45000,
    currency: "PKR",
    description:
      "Discover the beautiful valleys and historic places of Hunza.",
  },
  {
    id: "skardu-001",
    title: "Skardu & Shangrila Escape",
    destination: "Skardu",
    duration: "6 Days / 5 Nights",
    price: 55000,
    currency: "PKR",
    description:
      "Explore lakes, mountains, and the beautiful landscapes of Skardu.",
  },
  {
    id: "fairy-001",
    title: "Fairy Meadows Experience",
    destination: "Fairy Meadows",
    duration: "4 Days / 3 Nights",
    price: 38000,
    currency: "PKR",
    description:
      "Enjoy the alpine scenery and views of Nanga Parbat.",
  },
  {
    id: "khaplu-001",
    title: "Khaplu Cultural Journey",
    destination: "Khaplu",
    duration: "5 Days / 4 Nights",
    price: 48000,
    currency: "PKR",
    description:
      "Experience the heritage, architecture, and culture of Baltistan.",
  },
  {
    id: "deosai-001",
    title: "Deosai Plains Expedition",
    destination: "Deosai",
    duration: "3 Days / 2 Nights",
    price: 32000,
    currency: "PKR",
    description:
      "Explore the high-altitude plains and beautiful alpine lakes.",
  },
  {
    id: "ghizer-001",
    title: "Ghizer Valley Retreat",
    destination: "Ghizer",
    duration: "4 Days / 3 Nights",
    price: 35000,
    currency: "PKR",
    description:
      "Discover rivers, lakes, and peaceful mountain villages.",
  },
];

const initialFilters: PackageFilters = {
  destination: "",
  duration: "",
  minPrice: "",
  maxPrice: "",
};

const PAGE_SIZE = 6;

function getDurationDays(duration: string): number {
  const match = duration.match(/(\d+)\s*Days?/i);
  return match ? Number(match[1]) : 0;
}

function matchesDuration(
  duration: string,
  selectedDuration: string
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

function PackagesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") ?? ""
  );

  const [filters, setFilters] = useState<PackageFilters>({
    ...initialFilters,
    destination: searchParams.get("destination") ?? "",
  });

  const [sort, setSort] =
    useState<PackageSortOption>("featured");

  const [page, setPage] = useState(1);

  const destinations = useMemo(
    () => [...new Set(packages.map((item) => item.destination))],
    []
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
        filters.duration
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
            getDurationDays(b.duration)
        );
        break;

      case "duration-desc":
        result.sort(
          (a, b) =>
            getDurationDays(b.duration) -
            getDurationDays(a.duration)
        );
        break;

      case "name-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    return result;
  }, [search, filters, sort]);

  // Pagination
  const total = filteredPackages.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const paginatedPackages = filteredPackages.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleFilterChange = (nextFilters: PackageFilters) => {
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
    navigate(`/packages/${packageId}`);
  };

  const handleBookPackage = (packageId: string) => {
    navigate(`/packages/${packageId}`, {
      state: { openBooking: true },
    });
  };

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-slate-50">
        {/* Hero Section */}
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

        {/* Main Content */}
        <PageContainer className="py-8 sm:py-10 lg:py-12">
          <div className="space-y-8">
            {/* Search Bar */}
            <section className="w-full">
              <PackageSearchBar
                value={search}
                onChange={handleSearchChange}
                placeholder="Search by package or destination..."
              />
            </section>

            {/* Full Width Filter Panel */}
            <section className="w-full min-w-0">
              <FilterPanel
                filters={filters}
                destinations={destinations}
                onChange={handleFilterChange}
                onReset={handleReset}
              />
            </section>

            {/* Package Results */}
            <section className="min-w-0">
              {/* Results Header */}
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    Available Packages
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {total} package(s) found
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

              {/* Package Grid */}
              <div className="min-w-0">
                <PackageGrid
                  packages={paginatedPackages}
                  loading={false}
                  onOpen={handleOpenPackage}
                  onBook={handleBookPackage}
                />
              </div>

              {/* Pagination */}
              {total > PAGE_SIZE && (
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
          </div>
        </PageContainer>
      </main>

      <Footer />
    </>
  );
}

export default PackagesPage;
