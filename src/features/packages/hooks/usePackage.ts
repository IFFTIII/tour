
import { useQuery } from "@tanstack/react-query";

import packageService from "../services/packageService";
import type { PackageFilters } from "../types/package.types";

export const packageKeys = {
  all: ["packages"] as const,

  lists: () => [...packageKeys.all, "list"] as const,

  list: (filters?: PackageFilters) =>
    [...packageKeys.lists(), filters] as const,

  details: () => [...packageKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...packageKeys.details(), id] as const,
};

function isValidPackageId(packageId?: string): boolean {
  return Boolean(
    packageId && /^[a-fA-F0-9]{24}$/.test(packageId),
  );
}

function usePackage(packageId: string) {
  return useQuery({
    queryKey: packageKeys.detail(packageId),

    queryFn: () => packageService.getPackage(packageId),

    enabled: isValidPackageId(packageId),

    staleTime: 1000 * 60 * 5,
  });
}

export default usePackage;
