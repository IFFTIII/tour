
import { useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import PackageForm from "../../features/packages/components/PackageForm";
import  useCreatePackage  from "../../features/packages/hooks/useCreatePackage";

import type { PackageFormValues } from "../../features/packages/types/package.types";

function PackageCreatePage() {
  const navigate = useNavigate();

  const createPackageMutation = useCreatePackage();

  const handleSubmit = async (values: PackageFormValues) => {
    try {
      await createPackageMutation.mutateAsync(values);

      navigate("/admin/packages", {
        replace: true,
      });
    } catch (error) {
      console.error("Package creation failed:", error);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Page Header */}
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

      {/* Package Form */}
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
