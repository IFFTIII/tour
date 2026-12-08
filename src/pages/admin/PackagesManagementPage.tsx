
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import Button from "../../components/ui/Button";
import EmptyState from "../../components/feedback/EmptyState";
import ErrorState from "../../components/feedback/ErrorState";

import PackageTable from "../../features/packages/components/PackageTable";

import usePackages from "../../features/packages/hooks/usePackages";
import useUpdatePackageStatus from "../../features/packages/hooks/useUpdatePackageStatus";

import type { TourPackage } from "../../features/packages/types/package.types";

function PackagesManagementPage() {
  const navigate = useNavigate();

  const {
    packages,
    isLoading,
    isError,
    refetch,
  } = usePackages({});

  const statusMutation = useUpdatePackageStatus();

  const handleToggleStatus = async (packageId: string) => {
    const selectedPackage = packages.find(
      (item: TourPackage) => item.id === packageId
    );

    if (!selectedPackage) {
      return;
    }

    try {
      await statusMutation.mutateAsync({
        packageId: selectedPackage.id,
        isActive: !selectedPackage.isActive,
      });
    } catch (error) {
      console.error("Unable to update package status:", error);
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

  if (isError) {
    return (
      <ErrorState
        title="Unable to load packages"
        description="Something went wrong while loading tour packages."
        retry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Package Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, update, and manage your tour packages.
          </p>
        </div>

        <Button onClick={() => navigate("/admin/packages/new")}>
          <Plus size={18} className="mr-2" />
          Create Package
        </Button>
      </div>

      {!isLoading && tablePackages.length === 0 ? (
        <EmptyState
          title="No packages found"
          description="Create your first tour package to get started."
          action={
            <Button onClick={() => navigate("/admin/packages/new")}>
              Create Package
            </Button>
          }
        />
      ) : (
        <PackageTable
          packages={tablePackages}
          loading={isLoading}
          processingPackageId={
            statusMutation.isPending ? "processing" : undefined
          }
          onEdit={(packageId) =>
            navigate(`/admin/packages/${packageId}/edit`)
          }
          onDeactivate={handleToggleStatus}
        />
      )}
    </div>
  );
}

export default PackagesManagementPage;
