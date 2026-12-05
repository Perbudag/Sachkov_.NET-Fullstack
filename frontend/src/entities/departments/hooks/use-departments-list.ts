import { useQuery } from "@tanstack/react-query";
import { DepartmentsQueryOptions } from "../api";

type Props = {
  page: number;
  pageSize: number;
};

export function useDepartmentList({ page, pageSize }: Props) {
  const {
    data: pageResult,
    isLoading,
    error,
  } = useQuery(
    DepartmentsQueryOptions.getListPageOptions({ page, pageSize }),
  );

  const departments = pageResult?.value ?? [];
  const pagesCount = Math.ceil(
    (pageResult?.totalCount ?? 0) / (pageResult?.pageSize ?? 1),
  );

  return {
    departments,
    pagesCount,
    isLoading,
    error,
  };
}
