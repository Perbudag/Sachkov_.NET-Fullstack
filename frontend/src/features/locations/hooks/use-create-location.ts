import { LocationsApi, LocationsQueryOptions } from "@/entities/locations";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateLocation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    ...LocationsQueryOptions.createOptions(queryClient),
    onSuccess: () => {
      toast.success("Локация создана");
    },
  });

  return {
    createLocation: mutation.mutate,
    error: mutation.error,
    isPending: mutation.isPending,
  };
}
