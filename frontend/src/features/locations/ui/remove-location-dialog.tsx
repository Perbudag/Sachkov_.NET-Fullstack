"use client";

import { LocationsApi, LocationTableItem } from "@/entities/locations";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { useRemoveLocation } from "../hooks/use-remove-location";
import { isEnvelopeError } from "@/shared/api/axios-instance";
import { toast } from "sonner";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedItem: LocationTableItem;
};

export function RemoveLocationDialog({
  open,
  onOpenChange,
  selectedItem,
}: Props) {
  const { removeLocation, isPending } = useRemoveLocation();

  function onRemove() {
    if (selectedItem) {
      removeLocation(selectedItem.id, {
        onSuccess: () => {
          onOpenChange(false);
        },
        onError: (error) => {
          if (isEnvelopeError(error)) {
            error.apiErrors.forEach((err) => {
              toast.error(err.message);
            });
          } else {
            toast.error(error.message);
          }
        },
      });
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Вы уверены?</AlertDialogTitle>
          <AlertDialogDescription>
            Вы хотите удалить эту локацию?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Нет</AlertDialogCancel>
          <AlertDialogAction
            onClick={onRemove}
            variant="destructive"
            disabled={isPending}
          >
            Да
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
