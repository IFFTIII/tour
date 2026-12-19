
import { useMutation, useQueryClient } from "@tanstack/react-query";

import packageService from "../services/packageService";
import { packageKeys } from "./usePackage";

function useDeletePackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (packageId: string) =>
      packageService.deletePackage(packageId),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });
    },
  });
}

export default useDeletePackage;
