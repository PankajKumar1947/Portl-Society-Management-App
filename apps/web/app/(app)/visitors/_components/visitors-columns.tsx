"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { CheckIcon, EyeIcon, XIcon } from "lucide-react";
import {
  VISITOR_STATUS,
  VISITOR_TYPE_OPTIONS,
  type VisitorLogData,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, VisitorLogData>();

const VISITOR_STATUS_OPTIONS = [
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
  { label: "Rejected", value: "rejected" },
];

function getStatusBadgeVariant(
  status: string,
): "default" | "secondary" | "outline" {
  if (status === "approved" || status === "active") return "default";
  if (status === "pending") return "secondary";
  return "outline";
}

export function getVisitorsColumns({
  onUpdateStatus,
  updatingLogId,
}: {
  onUpdateStatus: (logId: string, status: "approved" | "rejected") => void;
  updatingLogId: string | null;
}): ColumnDef<DataTableFeatures, VisitorLogData, unknown>[] {
  return [
    columnHelper.accessor("name", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Visitor" />
      ),
      cell: ({ row, getValue }) => (
        <Link
          href={`/visitors/${row.original.logId}`}
          className="font-medium text-foreground hover:underline"
        >
          {getValue()}
        </Link>
      ),
    }),
    columnHelper.accessor("type", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Type" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          VISITOR_TYPE_OPTIONS.find((opt) => opt.value === value)?.label ??
          value.replace(/_/g, " ");
        return <Badge variant="secondary">{label}</Badge>;
      },
      meta: {
        label: "Type",
        variant: "select",
        options: [...VISITOR_TYPE_OPTIONS],
      },
    }),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          VISITOR_STATUS_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant={getStatusBadgeVariant(value)}>{label}</Badge>;
      },
      meta: {
        label: "Status",
        variant: "select",
        options: VISITOR_STATUS_OPTIONS,
      },
    }),
    columnHelper.accessor("mobile", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Mobile" />
      ),
    }),
    columnHelper.accessor((row) => row.purpose || "—", {
      id: "purpose",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Purpose" />
      ),
    }),
    columnHelper.accessor((row) => row.passCode || "—", {
      id: "passCode",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Pass Code" />
      ),
      cell: ({ getValue }) => (
        <span className="font-mono text-sm">{getValue()}</span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const visitor = row.original;
        const isPending = visitor.status === VISITOR_STATUS.PENDING;
        const isUpdating = updatingLogId === visitor.logId;

        return (
          <div className="flex items-center justify-center gap-1">
            {isPending ? (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Approve ${visitor.name}`}
                  disabled={isUpdating}
                  onClick={() => onUpdateStatus(visitor.logId, "approved")}
                >
                  <CheckIcon className="size-4 text-success" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Decline ${visitor.name}`}
                  disabled={isUpdating}
                  onClick={() => onUpdateStatus(visitor.logId, "rejected")}
                >
                  <XIcon className="size-4 text-destructive" />
                </Button>
              </>
            ) : null}
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              aria-label={`View ${visitor.name}`}
              render={<Link href={`/visitors/${visitor.logId}`} />}
            >
              <EyeIcon className="size-4" />
            </Button>
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, VisitorLogData, unknown>[];
}
