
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
    packageId && /^[a-fA-F0-9]{24}$/.test(packageId)
  );
}

/**
 * Fetch a single package for admin editing.
 * Retrieves both active and inactive packages.
 */
export function usePackage(packageId: string) {
  const query = useQuery({
    queryKey: packageKeys.detail(packageId),

    queryFn: () => packageService.getAdminPackage(packageId),

    enabled: isValidPackageId(packageId),

    staleTime: 0,

    retry: 1,
  });

  return {
    data: query.data,
    package: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

export default usePackage;
