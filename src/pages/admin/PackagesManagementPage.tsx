
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import Button from "../../components/ui/Button";
import EmptyState from "../../components/feedback/EmptyState";
import ErrorState from "../../components/feedback/ErrorState";

import PackageTable from "../../features/packages/components/PackageTable";

import usePackages from "../../features/packages/hooks/usePackages";
import useUpdatePackageStatus from "../../features/packages/hooks/useUpdatePackageStatus";

import { useAuthContext } from "../../context/AuthContext";

import type {
  PackageFilters,
  TourPackage,
} from "../../features/packages/types/package.types";

type PackageStatusFilter = "all" | "active" | "inactive";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 350;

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

  // Debounce search input to reduce unnecessary API requests.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [search]);

  // Reset pagination immediately when search or status changes.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, statusFilter]);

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

  const handleToggleStatus = async (packageId: string) => {
    if (!isAdmin || statusMutation.isPending) return;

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

      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        setErrorMessage(
          responseData?.message ||
            error.message ||
            "Unable to update package status."
        );
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(
          "An unexpected error occurred while updating package status."
        );
      }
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
      <ErrorState
        title="Unable to load packages"
        description="Something went wrong while loading tour packages."
        retry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isAdmin ? "Package Management" : "Tour Packages"}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {isAdmin
              ? "Create, update, and manage your tour packages."
              : "View available tour packages."}
          </p>
        </div>

        {isAdmin && (
          <Button onClick={() => navigate("/admin/packages/new")}>
            <Plus size={18} className="mr-2" />
            Create Package
          </Button>
        )}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4"
        >
          <h3 className="font-semibold text-red-800">
            Package Status Could Not Be Updated
          </h3>

          <p className="mt-1 text-sm text-red-700">
            {errorMessage}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                setStatusFilter(
                  event.target.value as PackageStatusFilter
                )
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All packages</option>
              <option value="active">Active packages</option>
              <option value="inactive">Inactive packages</option>
            </select>
          </div>
        )}
      </div>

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
          />

          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-4 sm:flex-row">
            <p className="text-sm text-slate-600">
              Total packages:{" "}
              <span className="font-semibold text-slate-900">
                {totalPackages}
              </span>
              {" · "}
              Page {currentPage} of {Math.max(1, totalPages)}
            </p>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                disabled={isLoading || currentPage <= 1}
                onClick={() =>
                  setPage((previous) => Math.max(1, previous - 1))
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
