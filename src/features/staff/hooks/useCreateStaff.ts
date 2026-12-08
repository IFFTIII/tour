
import { useMutation, useQueryClient } from "@tanstack/react-query";

import staffService from "../services/staffService";
import { staffKeys } from "./useStaff";
import type {
  StaffFormValues,
  StaffMember,
} from "../types/staff.types";

function useCreateStaff() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (values: StaffFormValues) =>
      staffService.createStaff(values),

    onSuccess: (createdStaff: StaffMember) => {
      queryClient.invalidateQueries({
        queryKey: staffKeys.lists(),
      });

      queryClient.setQueryData(
        staffKeys.detail(createdStaff.id),
        createdStaff
      );
    },
  });

  return {
    createStaff: mutation.mutateAsync,
    isCreating: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset,
  };
}

export default useCreateStaff;
