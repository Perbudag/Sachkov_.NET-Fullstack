import { apiClient } from "@/shared/api/axios-instance";
import { PageResult } from "@/shared/types/page-result.type";
import { PositionsTableItem } from "./types";

export type GetPositionsRequest = {
  page: number;
  pageSize: number;
};

export const PositionApi = {
  getPositions: async (signal: AbortSignal) => {
    const response = await apiClient.get<PositionsTableItem[]>("/positions");
    return response.data;
  },
};
