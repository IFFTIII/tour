
import { useQuery } from "@tanstack/react-query";

import staffService from "../services/staffService";
import type { StaffFilters } from "../types/staff.types";

export const staffKeys = {
  all: ["staff"] as const,
  lists: () => [...staffKeys.all, "list"] as const,
  list: (filters?: StaffFilters) =>
    [...staffKeys.lists(), filters ?? {}] as const,
  details: () => [...staffKeys.all, "detail"] as const,
  detail: (id: string) => [...staffKeys.details(), id] as const,
};

const defaultFilters: StaffFilters = {
  search: "",
  role: "",
  status: "",
};

interface UseStaffOptions {
  enabled?: boolean;
}

function useStaff(
  filters: StaffFilters = defaultFilters,
  options: UseStaffOptions = {}
) {
  const staffQuery = useQuery({
    queryKey: staffKeys.list(filters),
    queryFn: () => staffService.getStaff(filters),
    enabled: options.enabled ?? true,
    staleTime: 1000 * 60 * 2,
  });

  return {
    staff: staffQuery.data ?? [],
    isLoading: staffQuery.isPending,
    isFetching: staffQuery.isFetching,
    isError: staffQuery.isError,
    error: staffQuery.error,
    refetch: staffQuery.refetch,
  };
}

export default useStaff;
