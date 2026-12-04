import { apiClient } from "@/shared/api/axios-instance";
import { PageResult } from "@/shared/types/page-result.type";
import { PositionsTableItem } from "./types";
import { infiniteQueryOptions } from "@tanstack/react-query";

export type GetPositionsRequest = {
  cursor?: string;
  pageSize: number;
};

export const PositionApi = {
  getPositions: async (request: GetPositionsRequest, signal: AbortSignal) => {
    const response = await apiClient.get<PositionsTableItem[]>("/positions", {
      params: request,
      signal: signal,
    });

    return response.data;
  },
};

export const PositionsQueryOptions = {
  baseKey: "PositionList",

  getPositionsInfiniteOptions: ({ pageSize }: { pageSize: number }) => {
    return infiniteQueryOptions({
      queryFn: ({ pageParam, signal }) =>
        PositionApi.getPositions(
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
