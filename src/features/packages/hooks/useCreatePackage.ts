
import { useMutation, useQueryClient } from "@tanstack/react-query";


import packageService from "../services/packageService";

import type { PackageFormValues } from "../components/PackageForm";
import { packageKeys } from "./usePackage";

function useCreatePackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: PackageFormValues) =>
      packageService.createPackage(values),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });
    },
  });
}

export default useCreatePackage;
