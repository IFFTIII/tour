
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import Button from "../../components/ui/Button";
import AdminPageHeader from "../../layouts/AdminPageHeader";
import EmptyState from "../../components/feedback/EmptyState";
import ErrorState from "../../components/feedback/ErrorState";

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

function getErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;

    return (
      responseData?.message ||
      error.message ||
      fallback
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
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

  // Debounce search and reset pagination together.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [search]);

  // Build server-side filters.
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

  // Correct the current page if the result count decreases.
  useEffect(() => {
    if (!pagination) return;

    const lastValidPage = Math.max(1, pagination.totalPages);

    if (page > lastValidPage) {
      setPage(lastValidPage);
    }
  }, [pagination, page]);

  const handleStatusFilterChange = (
    value: PackageStatusFilter
  ) => {
    setStatusFilter(value);
    setPage(1);
    setErrorMessage("");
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
      (item: TourPackage) => item.id === packageId
    );

    if (!selectedPackage) return;

    setErrorMessage("");
    setProcessingPackageId(packageId);

    try {
      await statusMutation.mutateAsync({
        packageId: selectedPackage.id,
        isActive: !selectedPackage.isActive,
      });
    } catch (error: unknown) {
      console.error("Unable to update package status:", error);

      setErrorMessage(
        getErrorMessage(
          error,
          "Unable to update package status."
        )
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
      (item: TourPackage) => item.id === packageId
    );

    if (!selectedPackage) return;

    const confirmed = window.confirm(
      `Archive "${selectedPackage.name}"?\n\n` +
        "This will deactivate the package and remove it from public listings. " +
        "The package record and its historical booking references will be retained. " +
        "You can reactivate it later from the Inactive packages filter."
    );

    if (!confirmed) return;

    setErrorMessage("");
    setProcessingPackageId(packageId);

    try {
      await deleteMutation.mutateAsync(packageId);

      setErrorMessage("");
    } catch (error: unknown) {
      console.error("Unable to archive package:", error);

      setErrorMessage(
        getErrorMessage(
          error,
          "Unable to archive package."
        )
      );
    } finally {
      setProcessingPackageId(null);
    }
  };

  const tablePackages = packages.map((item: TourPackage) => ({
    id: item.id,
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

  if (isError) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title={isAdmin ? "Package Management" : "Tour Packages"}
          description={
            isAdmin
              ? "Create, update and manage your TourFlow tour packages."
              : "Explore available TourFlow tour packages."
          }
        />

        <ErrorState
          title="Unable to load packages"
          description="Something went wrong while loading tour packages."
          retry={() => {
            void refetch();
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={isAdmin ? "Package Management" : "Tour Packages"}
        description={
          isAdmin
            ? "Create, update and manage your tour packages, pricing and availability."
            : "Explore available tour packages and review their destinations and availability."
        }
      />

      {/* Page Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          {isAdmin
            ? "Manage your tour package inventory."
            : "Browse available tour packages."}
        </p>

        {isAdmin && (
          <Button onClick={() => navigate("/admin/packages/new")}>
            <Plus size={18} className="mr-2" />
            Create Package
          </Button>
        )}
      </div>

      {/* Mutation Error */}
      {errorMessage && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/70 p-5 shadow-lg shadow-red-900/5 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-300/40 bg-red-100/70 text-red-700">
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
                  d="M12 9v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-red-900">
                Package Action Could Not Be Completed
              </h3>

              <p className="mt-1 wrap-break-words text-sm leading-6 text-red-800">
                {errorMessage}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10 mb-4">
          <h2 className="text-base font-bold text-slate-900">
            Find Packages
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Search and filter your tour package inventory.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="package-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search packages
            </label>

            <input
              id="package-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or destination..."
              className="w-full rounded-xl border border-white/70 bg-white/60 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white/80 focus:ring-4 focus:ring-blue-100/70"
            />
          </div>

          {isAdmin && (
            <div>
              <label
                htmlFor="package-status"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Package status
              </label>

              <select
                id="package-status"
                value={statusFilter}
                onChange={(event) =>
                  handleStatusFilterChange(
                    event.target.value as PackageStatusFilter
                  )
                }
                className="w-full rounded-xl border border-white/70 bg-white/60 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-400 focus:bg-white/80 focus:ring-4 focus:ring-blue-100/70"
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
      {!isLoading && tablePackages.length === 0 ? (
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
      ) : (
        <>
          <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-indigo-400/10 blur-3xl"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/60 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Package Inventory
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Review and manage your tour packages.
                </p>
              </div>

              <div className="rounded-xl border border-blue-200/50 bg-blue-50/60 px-3 py-2">
                <p className="text-xs font-medium text-blue-700">
                  Total packages
                </p>
                <p className="text-lg font-bold tabular-nums text-blue-900">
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
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/70 bg-white/40 p-4 shadow-sm backdrop-blur-xl sm:flex-row sm:px-5">
            <p className="text-sm text-slate-600">
              Total packages:{" "}
              <span className="font-semibold text-slate-900">
                {totalPackages}
              </span>
              {" · "}
              Page{" "}
              <span className="font-semibold text-slate-900">
                {currentPage}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">
                {Math.max(1, totalPages)}
              </span>
            </p>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                disabled={isLoading || currentPage <= 1}
                onClick={() =>
                  setPage((previous) =>
                    Math.max(1, previous - 1)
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
                    Math.min(totalPages, previous + 1)
                  )
                }
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PackagesManagementPage;
