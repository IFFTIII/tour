
import { useMutation, useQueryClient } from "@tanstack/react-query";


import packageService from "../services/packageService";

import type { PackageFormValues } from "../components/PackageForm";
import { packageKeys } from "./usePackage";

export interface UpdatePackageVariables {
  packageId: string;
  values: PackageFormValues;
}

function useUpdatePackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      packageId,
      values,
    }: UpdatePackageVariables) =>
      packageService.updatePackage(packageId, values),

    onSuccess: async (updatedPackage) => {
      queryClient.setQueryData(
        packageKeys.detail(updatedPackage.id),
        updatedPackage
      );

      await queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });
    },
  });
}

export default useUpdatePackage;
