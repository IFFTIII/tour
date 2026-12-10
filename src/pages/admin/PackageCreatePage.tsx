
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Button from "../../components/ui/Button";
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
              .map((item) =>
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
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Button
          variant="outline"
          onClick={() => navigate("/admin/packages")}
        >
          Back to Packages
        </Button>

        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          Create Tour Package
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Add a new tour package to your TourFlow inventory.
        </p>
      </div>

      {successMessage && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4"
        >
          <h3 className="font-semibold text-green-800">
            Package Saved Successfully
          </h3>

          <p className="mt-1 text-sm text-green-700">
            {successMessage}
          </p>

          <div className="mt-3">
            <Button
              variant="primary"
              onClick={() => navigate("/admin/packages")}
            >
              View Packages
            </Button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4"
        >
          <h3 className="font-semibold text-red-800">
            Package Could Not Be Saved
          </h3>

          <p className="mt-1 text-sm text-red-700">
            {errorMessage}
          </p>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <PackageForm
          onSubmit={handleSubmit}
          loading={createPackageMutation.isPending}
        />
      </div>
    </div>
  );
}

export default PackageCreatePage;
