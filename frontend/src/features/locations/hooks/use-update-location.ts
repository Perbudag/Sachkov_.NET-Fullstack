import { LocationsQueryOptions } from "@/entities/locations";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useUpdateLocation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    ...LocationsQueryOptions.updateOptions(queryClient),
    onSuccess: () => {
      toast.success("Локация обновлена");
    },
  });

  return {
    updateLocation: mutation.mutate,
    error: mutation.error,
    isPending: mutation.isPending,
  };
}
