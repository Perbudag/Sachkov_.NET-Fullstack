import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { LocationTableItem } from "../types";
import { addressToString } from "../lib/address-to-string";
import { Edit, RemoveFormatting, Trash } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

type LocationsTableProps = {
  locations: LocationTableItem[];
  onEdit: (item: LocationTableItem) => void;
  onRemove: (item: LocationTableItem) => void;
};

export function LocationsTable({
  locations,
  onEdit,
  onRemove,
  ...props
}: LocationsTableProps & React.ComponentProps<"table">) {
  return (
    <Table {...props}>
      <TableHeader>
        <TableRow>
          <TableHead>Id</TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Адрес</TableHead>
          <TableHead>Количество подразделений</TableHead>
          <TableHead>Дата создания</TableHead>
          <TableHead colSpan={2}></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {locations.map((location) => (
          <TableRow key={location.id}>
            <TableCell>{location.id}</TableCell>
            <TableCell>{location.name}</TableCell>
            <TableCell className="max-w-[420px]">
              <div className="truncate">
                {addressToString(location.address)}
              </div>
            </TableCell>
            <TableCell>{location.departmentCount}</TableCell>
            <TableCell>
              {new Date(location.createdAt).toLocaleString()}
            </TableCell>
            <TableCell>
              <Button onClick={() => onEdit(location)} variant={"secondary"}>
                <Edit />
              </Button>
            </TableCell>
            <TableCell>
              <Button
                onClick={() => onRemove(location)}
                variant={"destructive"}
              >
                <Trash />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
