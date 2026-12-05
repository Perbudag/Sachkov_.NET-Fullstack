import { useInfiniteQuery } from "@tanstack/react-query";
import { Ref, useCallback } from "react";
import { PositionsQueryOptions } from "../api";

type Props = {
  pageSize: number;
};

export function usePositionList({ pageSize }: Props) {
  const {
    data: positions,
    isPending,
    error,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useInfiniteQuery(
    PositionsQueryOptions.getListInfiniteOptions({ pageSize }),
  );

  const cursorRef: Ref<HTMLDivElement> = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el) return;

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

      observer.observe(el);

      return () => observer.disconnect();
    },
    [error, fetchNextPage, hasNextPage, isFetchingNextPage],
  );

  return {
    positions: positions ?? [],
    isLoading: isPending,
    error,
    isFetchingNextPage,
    cursorRef,
  };
}
