"use client";

import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { VEHICLE_TYPE_OPTIONS, type VehicleInput } from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, VehicleInput>();

export function getResidentVehiclesColumns({
  canUpdate,
  onEdit,
  onDelete,
}: {
  canUpdate: boolean;
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
}): ColumnDef<DataTableFeatures, VehicleInput, unknown>[] {
  return [
    columnHelper.accessor("vehicleType", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Type" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          VEHICLE_TYPE_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant="secondary">{label}</Badge>;
      },
    }),
    columnHelper.accessor("vehicleNumber", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Registration No." />
      ),
      cell: ({ getValue }) => (
        <span className="font-mono font-medium">{getValue()}</span>
      ),
    }),
    columnHelper.accessor(
      (row) =>
        [row.vehicleBrand, row.vehicleModel].filter(Boolean).join(" ") || "—",
      {
        id: "makeModel",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Make & Model" />
        ),
      },
    ),
    columnHelper.accessor((row) => row.vehicleColor || "—", {
      id: "color",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Color" />
      ),
    }),
    columnHelper.accessor((row) => row.parkingSlot || "—", {
      id: "parkingSlot",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Parking Slot" />
      ),
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        if (!canUpdate) return null;
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Edit ${row.original.vehicleNumber}`}
              onClick={() => onEdit(row.index)}
            >
              <PencilIcon className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${row.original.vehicleNumber}`}
              onClick={() => onDelete(row.index)}
            >
              <Trash2Icon className="size-4 text-destructive" />
            </Button>
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, VehicleInput, unknown>[];
}
