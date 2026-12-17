
import { useQuery } from "@tanstack/react-query";

import departureService from "../services/departureService";
import type { DepartureFilters } from "../types/departure.types";

export const departureKeys = {
  all: ["departures"] as const,

  lists: () => [...departureKeys.all, "list"] as const,

  list: (filters?: DepartureFilters) =>
    [...departureKeys.lists(), filters] as const,

  details: () => [...departureKeys.all, "detail"] as const,

  detail: (departureId: string) =>
    [...departureKeys.details(), departureId] as const,
};

function isValidObjectId(id?: string): boolean {
  return Boolean(id && /^[a-fA-F0-9]{24}$/.test(id));
}

export function useDepartures(filters: DepartureFilters = {}) {
  const hasValidPackageId = isValidObjectId(filters.packageId);

  const query = useQuery({
    queryKey: departureKeys.list(filters),

    queryFn: () => departureService.getDepartures(filters),

    enabled: hasValidPackageId,

    staleTime: 1000 * 60 * 2,
  });

  return {
    departures: query.data?.departures ?? [],
    pagination: query.data?.pagination,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

export function useDeparture(departureId: string) {
  const query = useQuery({
    queryKey: departureKeys.detail(departureId),

    queryFn: () => departureService.getDepartureById(departureId),

    enabled: isValidObjectId(departureId),

    staleTime: 1000 * 60 * 2,
  });

  return {
    departure: query.data,

    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
