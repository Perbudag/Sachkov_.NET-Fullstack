"use client";

import {
  DepartmentsTable,
  useDepartmentList,
} from "@/entities/departments";
import { PagePagination } from "@/features/pagination";
import { QueryState } from "@/shared/components/query-state";

const PAGE_SIZE = 20;

type DepartmentsListProps = {
  page: number;
};

export function DepartmentsList({ page }: DepartmentsListProps) {
  const {
    departments,
    pagesCount,
    isLoading,
    error,
  } = useDepartmentList({
    page,
    pageSize: PAGE_SIZE,
  });

  return (
    <div className="flex flex-col p-5">
      <div className="overflow-hidden rounded-xl border">
        {departments.length > 0 && (
          <DepartmentsTable departments={departments} />
        )}
        <QueryState
          isLoading={isLoading}
          error={error}
          isEmpty={departments.length === 0}
        />
      </div>
      <PagePagination page={page} pagesCount={pagesCount} />
    </div>
  );
}
