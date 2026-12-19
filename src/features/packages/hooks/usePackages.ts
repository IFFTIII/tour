
import { useQuery } from "@tanstack/react-query";

import packageService from "../services/packageService";
import { packageKeys } from "./usePackage";

import type { PackageFilters } from "../types/package.types";

function usePackages(
  filters: PackageFilters = {},
  adminOnly = false
) {
  const query = useQuery({
    queryKey: [
      ...packageKeys.list(filters),
      adminOnly ? "admin" : "public",
    ],

    queryFn: () =>
      adminOnly
        ? packageService.getAdminPackages(filters)
        : packageService.getPackages(filters),

    staleTime: 1000 * 60 * 2,
    retry: 1,
  });

  return {
    packages: query.data?.packages ?? [],
    pagination: query.data?.pagination,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

export default usePackages;
