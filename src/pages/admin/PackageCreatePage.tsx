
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

      {/* Navigation and Instructions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/40 p-4 shadow-sm backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/50 dark:shadow-black/15">
        <p className="text-sm font-medium text-[#53616A] dark:text-slate-300">
          Create and publish a new tour package.
        </p>

        <Button
          variant="outline"
          onClick={() => navigate("/admin/packages")}
        >
          Back to Packages
        </Button>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div
          role="status"
          className="relative overflow-hidden rounded-2xl border border-[#367F91]/25 bg-[#EAF4F3]/80 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-[#78B5C0]/30 dark:bg-[#367F91]/15 dark:shadow-black/15"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/30 dark:bg-[#78B5C0]/15 dark:text-[#9ACBD3]">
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
              <h3 className="font-semibold text-[#14243D] dark:text-slate-100">
                Package Saved Successfully
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#367F91] dark:text-[#9ACBD3]">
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

      {/* Error Notification */}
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
                Package Could Not Be Saved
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
