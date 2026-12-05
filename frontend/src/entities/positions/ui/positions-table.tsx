import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { PositionTableItem } from "../types";
import { Spinner } from "@/shared/components/ui/spinner";
import { Ref } from "react";

export type PositionsTableProps = {
  positions: PositionTableItem[];
  cursorRef: Ref<HTMLDivElement>;
  isFetching: boolean;
};

export function PositionsTable({
  positions,
  cursorRef,
  isFetching,
  ...props
}: PositionsTableProps & React.ComponentProps<"div">) {
  return (
    <div {...props} className="min-h-0 flex-1">
      <Table containerClassName="h-full overflow-auto">
        <TableHeader className="sticky top-0 z-10 bg-background">
          <TableRow>
            <TableHead>Id</TableHead>
            <TableHead>Название</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {positions.map((position) => (
            <TableRow key={position.id}>
              <TableCell>{position.id}</TableCell>
              <TableCell>{position.name}</TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell colSpan={2} className="text-center">
              <div
                ref={cursorRef}
                className="flex flex-row items-center justify-center text-2xl font-semibold"
              >
                {isFetching && <Spinner />}
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
