import {
  PositionsTable,
  PositionsTableItem,
  PositionApi,
} from "@/entities/positions";
import { QueryState } from "@/shared/components/query-state";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

const PAGE_SIZE = 20;

export function PositionsList() {
  // const { data, isLoading, error } = useInfiniteQuery({
  //   queryFn: ({ pageParam, signal }) =>
  //     PositionApi.getPositions(
  //       { page: pageParam ?? 1, pageSize: PAGE_SIZE },
  //       signal,
  //     ),
  //   initialPageParam: 1,
  //   getNextPageParam: (response) => {
  //     if (!response) return undefined;

  //     const pageCount = Math.ceil(
  //       (response?.totalCount ?? 0) / (response?.pageSize ?? 1),
  //     );

  //     if (response.pageNumber > pageCount) return undefined;

  //     return response.pageNumber + 1;
  //   },
  //   select: (data) => {
  //     console.log(data);
  //     return data.pages.flatMap((page) => page.value);
  //   },
  //   queryKey: ["PositionList"],
  // });

  const { data, isLoading, error } = useQuery({
    queryFn: ({ signal }) => PositionApi.getPositions(signal),
    queryKey: ["PositionList"],
  });

  const positions = data ?? [];

  return (
    <div className="flex min-h-0 flex-1 flex-col p-5">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border">
        {positions.length > 0 && <PositionsTable positions={positions} />}
        <QueryState
          isLoading={isLoading}
          error={error}
          isEmpty={positions.length === 0}
        />
      </div>
    </div>
  );
}
