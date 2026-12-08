
import { useMutation, useQueryClient } from "@tanstack/react-query";

import staffService from "../services/staffService";
import { staffKeys } from "./useStaff";
import type { StaffMember } from "../types/staff.types";

interface UpdateStaffStatusPayload {
  staffId: string;
  isActive: boolean;
}

function useUpdateStaffStatus() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ staffId, isActive }: UpdateStaffStatusPayload) =>
      staffService.updateStaffStatus(staffId, isActive),

    onSuccess: (updatedStaff: StaffMember) => {
      queryClient.invalidateQueries({
        queryKey: staffKeys.lists(),
      });

      queryClient.setQueryData(
        staffKeys.detail(updatedStaff.id),
        updatedStaff
      );
    },
  });

  return {
    updateStaffStatus: mutation.mutateAsync,
    isUpdating: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset,
  };
}

export default useUpdateStaffStatus;
