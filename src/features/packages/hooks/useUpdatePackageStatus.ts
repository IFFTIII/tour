
import { useMutation, useQueryClient } from "@tanstack/react-query";


import packageService from "../services/packageService";

import { packageKeys } from "./usePackage";

export interface UpdatePackageStatusVariables {
  packageId: string;
  isActive: boolean;
}

function useUpdatePackageStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      packageId,
      isActive,
    }: UpdatePackageStatusVariables) =>
      packageService.updatePackageStatus(packageId, isActive),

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

export default useUpdatePackageStatus;
