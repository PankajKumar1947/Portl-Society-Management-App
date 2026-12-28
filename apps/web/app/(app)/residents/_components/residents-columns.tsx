"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { EyeIcon, Trash2Icon } from "lucide-react";
import {
  OWNERSHIP_OPTIONS,
  RESIDENT_TYPE_OPTIONS,
  type ResidentData,
  type ResidentKind,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, ResidentData>();

function getTypeBadgeVariant(
  type: ResidentKind,
): "default" | "secondary" | "outline" {
  if (type === "FAMILY") return "default";
  if (type === "SINGLE") return "secondary";
  return "outline";
}

export function getResidentsColumns({
  canDelete,
  onDelete,
}: {
  canDelete: boolean;
  onDelete: (resident: ResidentData) => void;
}): ColumnDef<DataTableFeatures, ResidentData, unknown>[] {
  return [
    columnHelper.accessor(
      (row) =>
        `${row.userDetails?.firstName ?? ""} ${row.userDetails?.lastName ?? ""}`.trim() ||
        "Resident",
      {
        id: "name",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Resident" />
        ),
        cell: ({ row, getValue }) => (
          <div className="flex items-center gap-2">
            <Link
              href={`/residents/${row.original.residentId}`}
              className="font-medium text-foreground hover:underline"
            >
              {getValue()}
            </Link>
            {row.original.isPrimary ? (
              <Badge variant="outline">Primary</Badge>
            ) : null}
          </div>
        ),
        meta: { label: "Resident", variant: "text" },
      },
    ),
    columnHelper.accessor(
      (row) =>
        row.flat?.flatNumber
          ? `Flat ${row.flat.flatNumber}${row.tower?.towerName ? ` · ${row.tower.towerName}` : ""}`
          : (row.tower?.towerName ?? "N/A"),
      {
        id: "unit",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Tower & Flat" />
        ),
        meta: { label: "Tower & Flat", variant: "text" },
      },
    ),
    columnHelper.accessor("residentType", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Type" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          RESIDENT_TYPE_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant={getTypeBadgeVariant(value)}>{label}</Badge>;
      },
      meta: {
        label: "Type",
        variant: "select",
        options: [...RESIDENT_TYPE_OPTIONS],
      },
    }),
    columnHelper.accessor("ownershipStatus", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Ownership" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          OWNERSHIP_OPTIONS.find((opt) => opt.value === value)?.label ?? value
        );
      },
      meta: {
        label: "Ownership",
        variant: "select",
        options: [...OWNERSHIP_OPTIONS],
      },
    }),
    columnHelper.accessor((row) => row.userDetails?.phoneNumber ?? "—", {
      id: "mobile",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Mobile" />
      ),
      meta: { label: "Mobile", variant: "text" },
    }),
    columnHelper.accessor((row) => row.userDetails?.email ?? "—", {
      id: "email",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Email" />
      ),
      meta: { label: "Email", variant: "text" },
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const resident = row.original;
        const fullName =
          `${resident.userDetails?.firstName ?? ""} ${resident.userDetails?.lastName ?? ""}`.trim() ||
          "Resident";
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              aria-label={`View ${fullName}`}
              render={<Link href={`/residents/${resident.residentId}`} />}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${fullName}`}
                onClick={() => onDelete(resident)}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, ResidentData, unknown>[];
}
