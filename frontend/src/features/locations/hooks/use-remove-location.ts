import { LocationsQueryOptions } from "@/entities/locations";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useRemoveLocation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    ...LocationsQueryOptions.removeOptions(queryClient),
    onSuccess: () => {
      toast.success("Локация удалена");
    },
  });

  return {
    removeLocation: mutation.mutate,
    error: mutation.error,
    isPending: mutation.isPending,
  };
}
