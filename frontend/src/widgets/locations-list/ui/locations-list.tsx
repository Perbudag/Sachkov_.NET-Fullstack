"use client";

import { useQuery } from "@tanstack/react-query";
import {
  LocationsApi,
  LocationsQueryOptions,
  LocationsTable,
  LocationTableItem,
} from "@/entities/locations";
import { PagePagination } from "@/features/pagination";
import { QueryState } from "@/shared/components/query-state";
import { Button } from "@/shared/components/ui/button";
import {
  CreateLocationDialog,
  RemoveLocationDialog,
  UpdateLocationDialog,
} from "@/features/locations";
import React from "react";

const PAGE_SIZE = 14;

type LocationsListProps = {
  page: number;
};

export function LocationsList({ page }: LocationsListProps) {
  const {
    data: pageResult,
    isLoading,
    error,
  } = useQuery(
    LocationsQueryOptions.getListPageOptions({ page, pageSize: PAGE_SIZE }),
  );

  const locations = pageResult?.value ?? [];
  const pagesCount = Math.ceil(
    (pageResult?.totalCount ?? 0) / (pageResult?.pageSize ?? 1),
  );

  const [createIsOpen, setCreateIsOpen] = React.useState(false);
  const [selectedItemForUpdate, setSelectedItemForUpdate] =
    React.useState<LocationTableItem>();
  const [selectedItemForRemove, setSelectedItemForRemove] =
    React.useState<LocationTableItem>();

  return (
    <div className="flex flex-col p-5">
      <div className="flex flex-row justify-end mb-3">
        <Button size="sm" onClick={() => setCreateIsOpen(true)}>
          Создать
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border">
        {locations.length > 0 && (
          <LocationsTable
            onEdit={(item) => setSelectedItemForUpdate(item)}
            onRemove={(item) => setSelectedItemForRemove(item)}
            locations={locations}
          />
        )}
        <QueryState
          isLoading={isLoading}
          error={error}
          isEmpty={locations.length === 0}
        />
      </div>

      <PagePagination page={page} pagesCount={pagesCount} />

      <CreateLocationDialog
        open={createIsOpen}
        onOpenChange={(open) => setCreateIsOpen(open)}
      />

      {selectedItemForUpdate && (
        <UpdateLocationDialog
          open={selectedItemForUpdate != undefined}
          onOpenChange={(open) => !open && setSelectedItemForUpdate(undefined)}
          selectedItem={selectedItemForUpdate!}
        />
      )}

      <RemoveLocationDialog
        open={selectedItemForRemove != undefined}
        onOpenChange={(open) => !open && setSelectedItemForRemove(undefined)}
        selectedItem={selectedItemForRemove!}
      />
    </div>
  );
}
