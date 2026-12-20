
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Plus, RefreshCw } from "lucide-react";

import Button from "../../components/ui/Button";
import AdminPageHeader from "../../layouts/AdminPageHeader";
import EmptyState from "../../components/feedback/EmptyState";

import PackageTable from "../../features/packages/components/PackageTable";

import usePackages from "../../features/packages/hooks/usePackages";
import useUpdatePackageStatus from "../../features/packages/hooks/useUpdatePackageStatus";
import useDeletePackage from "../../features/packages/hooks/useDeletePackage";

import { useAuthContext } from "../../context/AuthContext";

import type {
  PackageFilters,
  TourPackage,
} from "../../features/packages/types/package.types";

type PackageStatusFilter = "all" | "active" | "inactive";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 350;

const inputClasses =
  "w-full min-w-0 rounded-xl border border-white/70 bg-white/55 px-4 py-3 text-sm text-[#263F59] shadow-sm shadow-slate-900/5 outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/75 focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 dark:border-slate-600/70 dark:bg-slate-900/55 dark:text-slate-100 dark:shadow-black/10 dark:placeholder:text-slate-400 dark:hover:bg-slate-800/75 dark:focus:border-[#78B5C0]/60 dark:focus:bg-slate-800/85 dark:focus:ring-[#78B5C0]/10";

const glassPanelClasses =
  "relative overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 dark:border-slate-700/70 dark:bg-slate-900/50 dark:shadow-black/20 dark:hover:bg-slate-900/65";

function getErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;

    return responseData?.message || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

function getPackageId(item: TourPackage): string {
  const packageData = item as TourPackage & {
    _id?: string;
  };

  return packageData.id || packageData._id || "";
}

function PackagesManagementPage() {
  const navigate = useNavigate();
  const { user } = useAuthContext();

  const isAdmin = user?.role === "admin";

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState<PackageStatusFilter>("all");

  const [page, setPage] = useState(1);

  const [processingPackageId, setProcessingPackageId] =
    useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [search]);

  const filters: PackageFilters = {
    search: debouncedSearch || undefined,
    isActive:
      isAdmin && statusFilter !== "all"
        ? statusFilter === "active"
        : undefined,
    page,
    limit: PAGE_SIZE,
  };

  const {
    packages,
    pagination,
    isLoading,
    isError,
    refetch,
  } = usePackages(filters, isAdmin);

  const statusMutation = useUpdatePackageStatus();
  const deleteMutation = useDeletePackage();

  useEffect(() => {
    if (!pagination) return;

    const lastValidPage = Math.max(1, pagination.totalPages);

    if (page > lastValidPage) {
      setPage(lastValidPage);
    }
  }, [pagination, page]);

  const handleStatusFilterChange = (
    value: PackageStatusFilter,
  ) => {
    setStatusFilter(value);
    setPage(1);
    setErrorMessage("");
  };

  const handleRetry = () => {
    void refetch();
  };

  const handleToggleStatus = async (packageId: string) => {
    if (
      !isAdmin ||
      statusMutation.isPending ||
      deleteMutation.isPending
    ) {
      return;
    }

    const selectedPackage = packages.find(
      (item: TourPackage) => getPackageId(item) === packageId,
    );

    if (!selectedPackage) return;

    setErrorMessage("");
    setProcessingPackageId(packageId);

    try {
      await statusMutation.mutateAsync({
        packageId: getPackageId(selectedPackage),
        isActive: !selectedPackage.isActive,
      });
    } catch (error: unknown) {
      console.error("Unable to update package status:", error);

      setErrorMessage(
        getErrorMessage(
          error,
          "Unable to update package status.",
        ),
      );
    } finally {
      setProcessingPackageId(null);
    }
  };

  const handleDeletePackage = async (packageId: string) => {
    if (
      !isAdmin ||
      deleteMutation.isPending ||
      statusMutation.isPending
    ) {
      return;
    }

    const selectedPackage = packages.find(
      (item: TourPackage) => getPackageId(item) === packageId,
    );

    if (!selectedPackage) return;

    const confirmed = window.confirm(
      `Archive "${selectedPackage.name}"?\n\n` +
        "This will deactivate the package and remove it from public listings. " +
        "The package record and its historical booking references will be retained. " +
        "You can reactivate it later from the Inactive packages filter.",
    );

    if (!confirmed) return;

    setErrorMessage("");
    setProcessingPackageId(packageId);

    try {
      await deleteMutation.mutateAsync(
        getPackageId(selectedPackage),
      );

      setErrorMessage("");
    } catch (error: unknown) {
      console.error("Unable to archive package:", error);

      setErrorMessage(
        getErrorMessage(
          error,
          "Unable to archive package.",
        ),
      );
    } finally {
      setProcessingPackageId(null);
    }
  };

  const tablePackages = packages.map((item: TourPackage) => ({
    id: getPackageId(item),
    name: item.name,
    destination: item.destination,
    departureDate: item.departureDate,
    price: item.price,
    currency: item.currency,
    capacity: item.capacity,
    remainingSeats: item.remainingSeats,
    isActive: item.isActive,
  }));

  const currentPage = pagination?.page ?? page;
  const totalPages = pagination?.totalPages ?? 1;
  const totalPackages = pagination?.total ?? packages.length;

  const hasFilters =
    debouncedSearch.length > 0 || statusFilter !== "all";

  const headerTitle = isAdmin
    ? "Package Management"
    : "Tour Packages";

  const headerDescription = isAdmin
    ? "Create, update and manage your tour packages, pricing and availability."
    : "Explore available tour packages and review their destinations and availability.";

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={headerTitle}
        description={headerDescription}
      />

      {/* Page Actions */}
      <section className={`${glassPanelClasses} p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 h-1 w-10 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

            <h2 className="text-base font-bold text-[#14243D] dark:text-slate-100">
              {isAdmin ? "Package Inventory" : "Explore Packages"}
            </h2>

            <p className="mt-1 text-sm leading-6 text-[#53616A] dark:text-slate-300">
              {isAdmin
                ? "Manage your tour package inventory and availability."
                : "Browse available tour packages and discover destinations."}
            </p>
          </div>

          {isAdmin && (
            <Button
              onClick={() => navigate("/admin/packages/new")}
            >
              <Plus size={18} className="mr-2" />
              Create Package
            </Button>
          )}
        </div>
      </section>

      {/* Mutation Error */}
      {errorMessage && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/75 p-5 shadow-lg shadow-red-900/5 backdrop-blur-2xl dark:border-red-400/25 dark:bg-red-950/35 dark:shadow-black/10"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-300/40 bg-red-100/70 text-red-700 dark:border-red-400/25 dark:bg-red-900/35 dark:text-red-300">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 1 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-red-900 dark:text-red-200">
                Package Action Could Not Be Completed
              </h3>

              <p className="mt-1 wrap-break-words text-sm leading-6 text-red-800 dark:text-red-300">
                {errorMessage}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <section className={`${glassPanelClasses} p-5 sm:p-6`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#78B5C0]/10"
        />

        <div className="relative z-10 mb-5">
          <div className="mb-3 h-1 w-10 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

          <h2 className="text-base font-bold text-[#14243D] dark:text-slate-100">
            Find Packages
          </h2>

          <p className="mt-1 text-sm leading-6 text-[#53616A] dark:text-slate-300">
            Search and filter your tour package inventory.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="package-search"
              className="mb-2 block text-sm font-semibold text-[#263F59] dark:text-slate-200"
            >
              Search packages
            </label>

            <input
              id="package-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or destination..."
              className={inputClasses}
            />
          </div>

          {isAdmin && (
            <div>
              <label
                htmlFor="package-status"
                className="mb-2 block text-sm font-semibold text-[#263F59] dark:text-slate-200"
              >
                Package status
              </label>

              <select
                id="package-status"
                value={statusFilter}
                onChange={(event) =>
                  handleStatusFilterChange(
                    event.target.value as PackageStatusFilter,
                  )
                }
                className={inputClasses}
              >
                <option value="all">All packages</option>
                <option value="active">Active packages</option>
                <option value="inactive">Inactive packages</option>
              </select>
            </div>
          )}
        </div>
      </section>

      {/* Package Results */}
      {isError ? (
        <section className={`${glassPanelClasses} p-5 sm:p-6`}>
          <EmptyState
            title="Unable to load packages"
            description="Something went wrong while loading tour packages. Please try again."
            action={
              <Button
                variant="outline"
                onClick={handleRetry}
                disabled={isLoading}
              >
                <span className="inline-flex items-center gap-2">
                  <RefreshCw
                    size={16}
                    className={isLoading ? "animate-spin" : ""}
                  />
                  Try Again
                </span>
              </Button>
            }
          />
        </section>
      ) : !isLoading && tablePackages.length === 0 ? (
        <section className={`${glassPanelClasses} p-5 sm:p-6`}>
          <EmptyState
            title={
              hasFilters
                ? "No matching packages"
                : "No packages found"
            }
            description={
              hasFilters
                ? "No packages match your current search or filters. Try changing your search criteria."
                : isAdmin
                  ? "Create your first tour package to get started."
                  : "There are currently no active tour packages available."
            }
            action={
              isAdmin && !hasFilters ? (
                <Button
                  onClick={() => navigate("/admin/packages/new")}
                >
                  <Plus size={18} className="mr-2" />
                  Create Package
                </Button>
              ) : undefined
            }
          />
        </section>
      ) : (
        <>
          {/* Package Inventory */}
          <section className={glassPanelClasses}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#78B5C0]/10"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/70 bg-white/20 p-5 sm:p-6 dark:border-slate-700/70 dark:bg-slate-800/25">
              <div>
                <div className="mb-3 h-1 w-10 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

                <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
                  Package Inventory
                </h2>

                <p className="mt-1 text-sm leading-6 text-[#53616A] dark:text-slate-300">
                  Review and manage your tour packages.
                </p>
              </div>

              <div className="min-w-32 rounded-xl border border-[#367F91]/20 bg-[#EAF4F3]/80 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15">
                <p className="text-xs font-semibold text-[#367F91] dark:text-[#9ACBD3]">
                  Total packages
                </p>

                <p className="mt-1 text-xl font-bold tabular-nums text-[#14243D] dark:text-slate-100">
                  {totalPackages}
                </p>
              </div>
            </div>

            <div className="relative z-10 p-3 sm:p-5">
              <PackageTable
                packages={tablePackages}
                loading={isLoading}
                readOnly={!isAdmin}
                processingPackageId={processingPackageId}
                onEdit={(packageId) => {
                  if (isAdmin) {
                    navigate(`/admin/packages/${packageId}/edit`);
                  }
                }}
                onActivate={handleToggleStatus}
                onDeactivate={handleToggleStatus}
                onDelete={handleDeletePackage}
              />
            </div>
          </section>

          {/* Pagination */}
          <section className={`${glassPanelClasses} p-4 sm:px-5`}>
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-[#53616A] dark:text-slate-300">
                Total packages:{" "}
                <span className="font-semibold text-[#14243D] dark:text-slate-100">
                  {totalPackages}
                </span>
                {" · "}
                Page{" "}
                <span className="font-semibold text-[#14243D] dark:text-slate-100">
                  {currentPage}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#14243D] dark:text-slate-100">
                  {Math.max(1, totalPages)}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  disabled={isLoading || currentPage <= 1}
                  onClick={() =>
                    setPage((previous) =>
                      Math.max(1, previous - 1),
                    )
                  }
                >
                  Previous
                </Button>

                <Button
                  variant="secondary"
                  disabled={
                    isLoading ||
                    currentPage >= totalPages ||
                    totalPages === 0
                  }
                  onClick={() =>
                    setPage((previous) =>
                      Math.min(totalPages, previous + 1),
                    )
                  }
                >
                  Next
                </Button>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default PackagesManagementPage;
