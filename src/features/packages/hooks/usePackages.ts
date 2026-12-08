
import { useQuery } from "@tanstack/react-query";
import packageService from "../services/packageService";
import type { PackageFilters } from "../types/package.types";

function usePackages(filters: PackageFilters = {}) {
  const query = useQuery({
    queryKey: ["packages", filters],
    queryFn: () => packageService.getPackages(filters),
  });

  return {
    packages: query.data?.packages ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

export default usePackages;
