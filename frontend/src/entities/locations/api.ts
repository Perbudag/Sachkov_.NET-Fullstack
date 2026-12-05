import { apiClient } from "@/shared/api/axios-instance";
import { PageResult } from "@/shared/types/page-result.type";
import { LocationTableItem } from "./types";
import type { Address } from "@/shared/types/dto/address.type";
import { QueryClient, queryOptions } from "@tanstack/react-query";

export type GetLocationsListPageRequest = {
  Search?: string;
  MinDepartmentCount?: number;
  SortBy?: string;
  sordDir?: string;
  page: number;
  pageSize: number;
};

export type CreateLocationRequest = {
  name: string;
  address: Address;
};

export type UpdateLocationRequest = {
  id: string;
  name: string;
  address: Address;
};

export const LocationsApi = {
  getListPage: async (
    request: GetLocationsListPageRequest,
    signal?: AbortSignal,
  ) => {
    const response = await apiClient.get<PageResult<LocationTableItem[]>>(
      "/locations",
      {
        params: request,
        signal: signal,
      },
    );

    return response.data;
  },

  create: async (request: CreateLocationRequest) => {
    const response = await apiClient.post<string>("/locations", request);

    return response.data;
  },

  update: async (request: UpdateLocationRequest) => {
    const response = await apiClient.patch<LocationTableItem>(
      `/locations/${request.id}`,
      request,
    );

    return response.data;
  },

  remove: async (id: string) => {
    await apiClient.delete(`/locations/${id}`);
  },
};

export const LocationsQueryOptions = {
  baseKey: "LocationList",

  getListPageOptions: (request: GetLocationsListPageRequest) => {
    return queryOptions({
      queryFn: ({ signal }) => LocationsApi.getListPage(request, signal),
      queryKey: [LocationsQueryOptions.baseKey, request.page],
    });
  },

  createOptions: (queryClient: QueryClient) => {
    return {
      mutationFn: LocationsApi.create,
      onSettled: async () => {
        await queryClient.invalidateQueries({
          queryKey: [LocationsQueryOptions.baseKey],
        });
      },
    };
  },

  updateOptions: (queryClient: QueryClient) => {
    return {
      mutationFn: LocationsApi.update,
      onSettled: async () => {
        await queryClient.invalidateQueries({
          queryKey: [LocationsQueryOptions.baseKey],
        });
      },
    };
  },

  removeOptions: (queryClient: QueryClient) => {
    return {
      mutationFn: LocationsApi.remove,
      onSettled: async () => {
        await queryClient.invalidateQueries({
          queryKey: [LocationsQueryOptions.baseKey],
        });
      },
    };
  },
};
