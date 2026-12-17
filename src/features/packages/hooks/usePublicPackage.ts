
import { useQuery } from "@tanstack/react-query";

import packageService from "../services/packageService";

function isValidPackageId(packageId?: string): boolean {
  return Boolean(packageId && /^[a-fA-F0-9]{24}$/.test(packageId));
}

export const publicPackageKeys = {
  all: ["packages", "public"] as const,
  detail: (id: string) => [...publicPackageKeys.all, "detail", id] as const,
};

/**
 * Fetch one active package through the public API.
 */
export function usePublicPackage(packageId: string) {
  const query = useQuery({
    queryKey: publicPackageKeys.detail(packageId),
    queryFn: () => packageService.getPackage(packageId),
    enabled: isValidPackageId(packageId),
    staleTime: 60_000,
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

export default usePublicPackage;
