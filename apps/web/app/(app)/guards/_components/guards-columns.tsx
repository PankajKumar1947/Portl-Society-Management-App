"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { EyeIcon, Trash2Icon } from "lucide-react";
import {
  GUARD_STATUS_OPTIONS,
  POLICE_OPTIONS,
  SHIFT_OPTIONS,
  type GuardData,
  type GuardStatus,
  type PoliceVerificationStatus,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, GuardData>();

function getStatusBadgeVariant(
  status: GuardStatus,
): "default" | "secondary" | "outline" {
  if (status === "ACTIVE") return "default";
  if (status === "ON_LEAVE") return "secondary";
  return "outline";
}

function getPoliceBadgeVariant(
  status: PoliceVerificationStatus,
): "default" | "secondary" | "outline" {
  if (status === "VERIFIED") return "default";
  if (status === "PENDING") return "secondary";
  return "outline";
}

export function getGuardsColumns({
  canDelete,
  onDelete,
}: {
  canDelete: boolean;
  onDelete: (guard: GuardData) => void;
}): ColumnDef<DataTableFeatures, GuardData, unknown>[] {
  return [
    columnHelper.accessor(
      (row) =>
        `${row.userDetails?.firstName ?? ""} ${row.userDetails?.lastName ?? ""}`.trim() ||
        "Guard",
      {
        id: "name",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Guard" />
        ),
        cell: ({ row, getValue }) => (
          <Link
            href={`/guards/${row.original.guardId}`}
            className="font-medium text-foreground hover:underline"
          >
            {getValue()}
          </Link>
        ),
      },
    ),
    columnHelper.accessor(
      (row) => {
        const shiftLabel =
          SHIFT_OPTIONS.find((opt) => opt.value === row.shiftType)?.label ??
          row.shiftType;
        return `${row.gateNumber} · ${shiftLabel}`;
      },
      {
        id: "duty",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Gate & Shift" />
        ),
      },
    ),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          GUARD_STATUS_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant={getStatusBadgeVariant(value)}>{label}</Badge>;
      },
      meta: {
        label: "Status",
        variant: "select",
        options: [...GUARD_STATUS_OPTIONS],
      },
    }),
    columnHelper.accessor("policeVerificationStatus", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Verification" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          POLICE_OPTIONS.find((opt) => opt.value === value)?.label ?? value;
        return <Badge variant={getPoliceBadgeVariant(value)}>{label}</Badge>;
      },
      meta: {
        label: "Verification",
        variant: "select",
        options: [...POLICE_OPTIONS],
      },
    }),
    columnHelper.accessor((row) => row.userDetails?.phoneNumber ?? "—", {
      id: "mobile",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Mobile" />
      ),
    }),
    columnHelper.accessor((row) => row.agencyName || "—", {
      id: "agency",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Agency" />
      ),
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const guard = row.original;
        const fullName =
          `${guard.userDetails?.firstName ?? ""} ${guard.userDetails?.lastName ?? ""}`.trim() ||
          "Guard";
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              aria-label={`View ${fullName}`}
              render={<Link href={`/guards/${guard.guardId}`} />}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${fullName}`}
                onClick={() => onDelete(guard)}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, GuardData, unknown>[];
}
