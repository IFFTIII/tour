
import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { RefreshCw } from "lucide-react";

import Button from "../../components/ui/Button";
import AdminPageHeader from "../../layouts/AdminPageHeader";
import EmptyState from "../../components/feedback/EmptyState";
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
                  }`,
              )
              .join(" | ")
          : "";

        setErrorMessage(
          validationMessage ||
            responseData?.message ||
            error.message ||
            "Unable to update the package.",
        );
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(
          "An unexpected error occurred while updating the package.",
        );
      }
    }
  };

  const handleRetry = () => {
    void refetch();
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <AdminPageHeader
          title="Edit Tour Package"
          description="Update package information, itinerary, pricing and availability."
        />

        <div className="space-y-4 rounded-3xl border border-white/70 bg-white/40 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-slate-700/70 dark:bg-slate-900/50 dark:shadow-black/20">
          <Skeleton variant="rectangular" className="h-10 w-64" />
          <Skeleton variant="card" className="h-96" />
        </div>
      </div>
    );
  }

  if (isError || !packageData || !id) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <AdminPageHeader
          title="Edit Tour Package"
          description="Review and update the information for an existing TourFlow package."
        />

        <div className="rounded-3xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-slate-700/70 dark:bg-slate-900/55 dark:shadow-black/20">
          <EmptyState
            title="Package not found"
            description="The requested package could not be loaded. Please check the package ID and try again."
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
        </div>

        <Button
          variant="outline"
          onClick={() => navigate("/admin/packages")}
        >
          Back to Packages
        </Button>
      </div>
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
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <AdminPageHeader
        title="Edit Tour Package"
        description="Update package information, itinerary, pricing and availability to keep your TourFlow inventory accurate."
      />

      {/* Navigation and Instructions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/40 p-4 shadow-sm backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/50 dark:shadow-black/15">
        <p className="text-sm font-medium text-[#53616A] dark:text-slate-300">
          Modify the details of your selected tour package.
        </p>

        <Button
          variant="outline"
          onClick={() => navigate("/admin/packages")}
        >
          Back to Packages
        </Button>
      </div>

      {/* Update Error */}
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
                Package Could Not Be Updated
              </h3>

              <p className="mt-1 wrap-break-words text-sm leading-6 text-red-800 dark:text-red-300">
                {errorMessage}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Package Form Panel */}
      <section className="relative overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-xl shadow-[#14243D]/6 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 hover:shadow-2xl hover:shadow-[#14243D]/8 dark:border-slate-700/70 dark:bg-slate-900/50 dark:shadow-black/20 dark:hover:bg-slate-900/65 dark:hover:shadow-black/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#78B5C0]/10"
        />

        <div className="relative z-10 border-b border-white/70 bg-white/20 p-5 sm:p-6 dark:border-slate-700/70 dark:bg-slate-800/25">
          <div className="mb-3 h-1 w-12 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

          <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
            Package Information
          </h2>

          <p className="mt-1 text-sm text-[#53616A] dark:text-slate-300">
            Update the package details using the form below.
          </p>
        </div>

        <div className="relative z-10 p-5 sm:p-7">
          <PackageForm
            key={packageData.id}
            initialValues={initialValues}
            onSubmit={handleSubmit}
            loading={updateMutation.isPending}
          />
        </div>
      </section>
    </div>
  );
}

export default PackageEditPage;
