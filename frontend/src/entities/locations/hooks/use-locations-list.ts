import { useQuery } from "@tanstack/react-query";
import { LocationsQueryOptions } from "../api";

type Props = {
  page: number;
  pageSize: number;
};

export function useLocationList(props: Props) {
  const {
    data: pageResult,
    isLoading,
    error,
  } = useQuery(
    LocationsQueryOptions.getListPageOptions({
      page: props.page,
      pageSize: props.pageSize,
    }),
  );

  const locations = pageResult?.value ?? [];
  const pagesCount = Math.ceil(
    (pageResult?.totalCount ?? 0) / (pageResult?.pageSize ?? 1),
  );

  return {
    locations,
    pagesCount,
    isLoading,
    error,
  };
}
