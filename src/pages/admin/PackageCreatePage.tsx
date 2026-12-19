
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Button from "../../components/ui/Button";
import AdminPageHeader from "../../layouts/AdminPageHeader";
import PackageForm from "../../features/packages/components/PackageForm";
import useCreatePackage from "../../features/packages/hooks/useCreatePackage";

import type { PackageFormValues } from "../../features/packages/types/package.types";

interface ValidationError {
  field?: string;
  message?: string;
}

function PackageCreatePage() {
  const navigate = useNavigate();
  const createPackageMutation = useCreatePackage();

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (values: PackageFormValues) => {
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await createPackageMutation.mutateAsync(values);

      setSuccessMessage(
        "Your tour package has been successfully saved."
      );
    } catch (error: unknown) {
      console.error("Package creation failed:", error);

      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        const validationErrors: ValidationError[] =
          responseData?.errors ??
          responseData?.data ??
          [];

        const validationMessage = Array.isArray(validationErrors)
          ? validationErrors
              .map(
                (item) =>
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
            "Unable to save the package."
        );
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(
          "An unexpected error occurred while saving the package."
        );
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <AdminPageHeader
        title="Create Tour Package"
        description="Add a new tour package to your TourFlow inventory by providing its details, pricing, itinerary and availability."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Create and publish a new tour package.
        </p>

        <Button
          variant="outline"
          onClick={() => navigate("/admin/packages")}
        >
          Back to Packages
        </Button>
      </div>

      {successMessage && (
        <div
          role="status"
          className="relative overflow-hidden rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/40 bg-emerald-100/70 text-emerald-700">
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
                  d="m5 12 4 4L19 6"
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-emerald-900">
                Package Saved Successfully
              </h3>

              <p className="mt-1 text-sm leading-6 text-emerald-800">
                {successMessage}
              </p>

              <div className="mt-4">
                <Button
                  variant="primary"
                  onClick={() => navigate("/admin/packages")}
                >
                  View Packages
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                Package Could Not Be Saved
              </h3>

              <p className="mt-1 wrap-break-words text-sm leading-6 text-red-800">
                {errorMessage}
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10 border-b border-white/60 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Package Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Complete the form below to add your tour package.
          </p>
        </div>

        <div className="relative z-10 p-5 sm:p-7">
          <PackageForm
            onSubmit={handleSubmit}
            loading={createPackageMutation.isPending}
          />
        </div>
      </section>
    </div>
  );
}

export default PackageCreatePage;
