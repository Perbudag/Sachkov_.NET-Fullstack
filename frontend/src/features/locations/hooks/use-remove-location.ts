import { locationsApi } from "@/entities/locations";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useRemoveLocation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: locationsApi.remove,
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["LocationItems"] });
    },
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
