import { apiClient } from "@/shared/api/axios-instance";
import { PageResult } from "@/shared/types/page-result.type";
import { DepartmentTableItem } from "./types";
import { queryOptions } from "@tanstack/react-query";

export type GetListPageRequest = {
  search?: string;
  sortBy?: string;
  sortDir?: string;
  page: number;
  pageSize: number;
};

export const DepartmentsApi = {
  getListPage: async (
    request: GetListPageRequest,
    signal?: AbortSignal,
  ) => {
    const response = await apiClient.get<PageResult<DepartmentTableItem[]>>(
      "/departments",
      {
        params: request,
        signal: signal,
      },
    );

    return response.data;
  },
};

export const DepartmentsQueryOptions = {
  baseKey: "DepartmentList",

  getListPageOptions: (request: GetListPageRequest) => {
    return queryOptions({
      queryFn: ({ signal }) =>
        DepartmentsApi.getListPage(request, signal),
      queryKey: [DepartmentsQueryOptions.baseKey, request.page],
    });
  },
};
