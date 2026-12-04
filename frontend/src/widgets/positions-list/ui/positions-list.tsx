import {
  PositionsTable,
  PositionApi,
  PositionsQueryOptions,
} from "@/entities/positions";
import { QueryState } from "@/shared/components/query-state";
import { Spinner } from "@/shared/components/ui/spinner";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { Ref, useCallback } from "react";

const PAGE_SIZE = 20;

export function PositionsList() {
  const {
    data,
    isPending,
    error,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useInfiniteQuery(
    PositionsQueryOptions.getPositionsInfiniteOptions({ pageSize: PAGE_SIZE }),
  );

  const cursorRef: Ref<HTMLDivElement> = useCallback(
    (el) => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (
            entries[0].isIntersecting &&
            hasNextPage &&
            !isFetchingNextPage &&
            !error
          ) {
            fetchNextPage();
          }
        },
        { threshold: 0.5 },
      );

      if (el) {
        observer.observe(el);

        return () => observer.disconnect();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage],
  );

  const positions = data ?? [];

  return (
    <div className="flex min-h-0 flex-1 flex-col p-5">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border">
        {positions.length > 0 && (
          <PositionsTable
            isFetching={isFetchingNextPage}
            cursorRef={cursorRef}
            positions={positions}
          />
        )}
        <QueryState
          isLoading={isPending}
          error={error}
          isEmpty={positions.length === 0}
        />
      </div>
    </div>
  );
}
