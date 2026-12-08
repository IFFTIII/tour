
import { useMutation, useQueryClient } from "@tanstack/react-query";

import staffService from "../services/staffService";
import { staffKeys } from "./useStaff";
import type {
  StaffFormValues,
  StaffMember,
} from "../types/staff.types";

interface UpdateStaffPayload {
  staffId: string;
  values: StaffFormValues;
}

function useUpdateStaff() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ staffId, values }: UpdateStaffPayload) =>
      staffService.updateStaff(staffId, values),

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
    updateStaff: mutation.mutateAsync,
    isUpdating: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset,
  };
}

export default useUpdateStaff;
