import { apiClient } from "@/shared/api/axios-instance";
import { PositionTableItem } from "./types";
import { infiniteQueryOptions } from "@tanstack/react-query";

export type GetListRequest = {
  cursor?: string;
  pageSize: number;
};

export const PositionsApi = {
  getList: async (request: GetListRequest, signal: AbortSignal) => {
    const response = await apiClient.get<PositionTableItem[]>("/positions", {
      params: request,
      signal: signal,
    });

    return response.data;
  },
};

export const PositionsQueryOptions = {
  baseKey: "PositionList",

  getListInfiniteOptions: ({ pageSize }: { pageSize: number }) => {
    return infiniteQueryOptions({
      queryFn: ({ pageParam, signal }) =>
        PositionsApi.getList(
          { cursor: pageParam, pageSize: pageSize },
          signal,
        ),
      initialPageParam: "",
      getNextPageParam: (response) => {
        if (response.length < pageSize) return undefined;

        return response[pageSize - 1].id;
      },
      select: (data) => {
        return data.pages.flatMap((p) => p);
      },
      queryKey: [PositionsQueryOptions.baseKey],
    });
  },
};
