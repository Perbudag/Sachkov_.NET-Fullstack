import {
  PositionsTable,
  usePositionList,
} from "@/entities/positions";
import { QueryState } from "@/shared/components/query-state";

const PAGE_SIZE = 20;

export function PositionsList() {
  const {
    positions,
    isLoading,
    error,
    isFetchingNextPage,
    cursorRef,
  } = usePositionList({ pageSize: PAGE_SIZE });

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
          isLoading={isLoading}
          error={error}
          isEmpty={positions.length === 0}
        />
      </div>
    </div>
  );
}
