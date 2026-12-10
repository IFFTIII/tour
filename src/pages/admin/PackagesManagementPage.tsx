
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import Button from "../../components/ui/Button";
import EmptyState from "../../components/feedback/EmptyState";
import ErrorState from "../../components/feedback/ErrorState";

import PackageTable from "../../features/packages/components/PackageTable";

import usePackages from "../../features/packages/hooks/usePackages";
import useUpdatePackageStatus from "../../features/packages/hooks/useUpdatePackageStatus";

import { useAuthContext } from "../../context/AuthContext";

import type { TourPackage } from "../../features/packages/types/package.types";

function PackagesManagementPage() {
  const navigate = useNavigate();

  const { user } = useAuthContext();

  // Check the logged-in user's role.
  const isAdmin = user?.role === "admin";

  // Admin fetches all packages.
  // Staff fetches only active public packages.
  const {
    packages,
    isLoading,
    isError,
    refetch,
  } = usePackages({}, isAdmin);

  const statusMutation = useUpdatePackageStatus();

  // Toggle package status (admin only).
  const handleToggleStatus = async (packageId: string) => {
    if (!isAdmin) return;

    const selectedPackage = packages.find(
      (item: TourPackage) => item.id === packageId
    );

    if (!selectedPackage) return;

    try {
      await statusMutation.mutateAsync({
        packageId: selectedPackage.id,
        isActive: !selectedPackage.isActive,
      });
    } catch (error) {
      console.error("Unable to update package status:", error);
    }
  };

  // Prepare data for the package table.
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

  // Loading error.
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
      {/* Page Header */}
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

        {/* Create Package: Admin Only */}
        {isAdmin && (
          <Button onClick={() => navigate("/admin/packages/new")}>
            <Plus size={18} className="mr-2" />
            Create Package
          </Button>
        )}
      </div>

      {/* Empty State */}
      {!isLoading && tablePackages.length === 0 ? (
        <EmptyState
          title="No packages found"
          description={
            isAdmin
              ? "Create your first tour package to get started."
              : "There are currently no active tour packages available."
          }
          action={
            isAdmin ? (
              <Button onClick={() => navigate("/admin/packages/new")}>
                <Plus size={18} className="mr-2" />
                Create Package
              </Button>
            ) : undefined
          }
        />
      ) : (
        /* Package Table */
        <PackageTable
          packages={tablePackages}
          loading={isLoading}
          readOnly={!isAdmin}
          processingPackageId={
            statusMutation.isPending ? "processing" : undefined
          }
          onEdit={(packageId) => {
            if (isAdmin) {
              navigate(`/admin/packages/${packageId}/edit`);
            }
          }}
          onDeactivate={handleToggleStatus}
        />
      )}
    </div>
  );
}

export default PackagesManagementPage;
