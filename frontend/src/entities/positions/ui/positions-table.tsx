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
    <Table>
      <TableHeader>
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
  );
}
