"use client";

import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { RELATIONSHIP_OPTIONS, type FamilyMemberData } from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, FamilyMemberData>();

export function getResidentFamilyColumns({
  canUpdate,
  onEdit,
  onDelete,
}: {
  canUpdate: boolean;
  onEdit: (member: FamilyMemberData) => void;
  onDelete: (member: FamilyMemberData) => void;
}) {
  return [
    columnHelper.accessor(
      (row) => `${row.firstName} ${row.lastName}`.trim(),
      {
        id: "name",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Name" />
        ),
        cell: ({ getValue }) => (
          <span className="font-medium">{getValue()}</span>
        ),
      },
    ),
    columnHelper.accessor("relationship", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Relationship" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          RELATIONSHIP_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant="secondary">{label}</Badge>;
      },
    }),
    columnHelper.accessor((row) => row.phoneNumber || "—", {
      id: "phoneNumber",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Phone Number" />
      ),
    }),
    columnHelper.accessor((row) => row.passCode || "—", {
      id: "passCode",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Pass Code" />
      ),
      cell: ({ getValue }) => (
        <span className="font-mono text-xs">{getValue()}</span>
      ),
    }),
    columnHelper.accessor((row) => row.dateOfBirth || "—", {
      id: "dateOfBirth",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Date of Birth" />
      ),
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        if (!canUpdate) return null;
        const member = row.original;
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Edit ${member.firstName}`}
              onClick={() => onEdit(member)}
            >
              <PencilIcon className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${member.firstName}`}
              onClick={() => onDelete(member)}
            >
              <Trash2Icon className="size-4 text-destructive" />
            </Button>
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, FamilyMemberData, unknown>[];
}
