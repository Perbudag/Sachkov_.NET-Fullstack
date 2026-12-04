import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { PositionsTableItem } from "../types";

export type PositionTableProps = {
  positions: PositionsTableItem[];
};

export function PositionsTable({ positions }: PositionTableProps) {
  return (
    <div className="min-h-0 flex-1">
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
        </TableBody>
      </Table>
    </div>
  );
}
