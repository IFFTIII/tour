
import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import Button from "../../components/ui/Button";
import ErrorState from "../../components/feedback/ErrorState";
import Skeleton from "../../components/feedback/Skeleton";

import PackageForm from "../../features/packages/components/PackageForm";
import usePackage from "../../features/packages/hooks/usePackage";
import useUpdatePackage from "../../features/packages/hooks/useUpdatePackage";

import type {
  PackageFormValues,
  PackageItineraryDay,
} from "../../features/packages/types/package.types";

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toISOString().slice(0, 10);
}

function PackageEditPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [errorMessage, setErrorMessage] = useState("");

  const {
    data: packageData,
    isLoading,
    isError,
    refetch,
  } = usePackage(id ?? "");

  const updateMutation = useUpdatePackage();

  const handleSubmit = async (values: PackageFormValues) => {
    if (!id) return;

    setErrorMessage("");

    try {
      await updateMutation.mutateAsync({
        packageId: id,
        values,
      });

      navigate("/admin/packages", { replace: true });
    } catch (error: unknown) {
      console.error("Package update failed:", error);

      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        const validationErrors = responseData?.errors;

        const validationMessage = Array.isArray(validationErrors)
          ? validationErrors
              .map(
                (item: { field?: string; message?: string }) =>
                  `${item.field || "Field"}: ${
                    item.message || "Invalid value"
                  }`
              )
              .join(" | ")
          : "";

        setErrorMessage(
          validationMessage ||
            responseData?.message ||
            error.message ||
            "Unable to update the package."
        );
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(
          "An unexpected error occurred while updating the package."
        );
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton variant="rectangular" className="h-10 w-64" />
        <Skeleton variant="card" className="h-96" />
      </div>
    );
  }

  if (isError || !packageData || !id) {
    return (
      <ErrorState
        title="Package not found"
        description="The requested package could not be loaded. Please check the package ID and try again."
        retry={refetch}
      />
    );
  }

  const itinerary: PackageItineraryDay[] = (
    packageData.itinerary ?? []
  ).map((item, index) => ({
    day: index + 1,
    title: item.title,
    description: item.description,
  }));

  const initialValues: PackageFormValues = {
    name: packageData.name,
    destination: packageData.destination,
    shortSummary: packageData.shortSummary,
    description: packageData.description,
    price: packageData.price,
    currency: packageData.currency,
    departureDate: formatDate(packageData.departureDate),
    endDate: formatDate(packageData.endDate),
    capacity: packageData.capacity,
    image: packageData.image,
    itinerary,
    inclusions: packageData.inclusions ?? [],
    exclusions: packageData.exclusions ?? [],
    isActive: packageData.isActive,
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Button
          variant="outline"
          onClick={() => navigate("/admin/packages")}
        >
          Back to Packages
        </Button>

        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          Edit Tour Package
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Update package information, itinerary, pricing and availability.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4"
        >
          <h3 className="font-semibold text-red-800">
            Package Could Not Be Updated
          </h3>

          <p className="mt-1 text-sm text-red-700">
            {errorMessage}
          </p>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <PackageForm
          key={packageData.id}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          loading={updateMutation.isPending}
        />
      </div>
    </div>
  );
}

export default PackageEditPage;
