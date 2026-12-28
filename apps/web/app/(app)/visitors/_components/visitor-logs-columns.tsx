"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { EyeIcon } from "lucide-react";
import { VISITOR_TYPE_OPTIONS } from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

export type VisitorLogEventRow = {
  id: string;
  logId: string;
  visitorName: string;
  visitorType: string;
  mobile: string;
  passCode?: string;
  status?: string;
  direction: "ENTRY" | "EXIT";
  timestamp: string;
};

const DIRECTION_OPTIONS = [
  { label: "Entry", value: "ENTRY" },
  { label: "Exit", value: "EXIT" },
];

const columnHelper = createColumnHelper<
  DataTableFeatures,
  VisitorLogEventRow
>();

export function getVisitorLogsColumns({
  onView,
}: {
  onView: (row: VisitorLogEventRow) => void;
}): ColumnDef<DataTableFeatures, VisitorLogEventRow, unknown>[] {
  return [
    columnHelper.accessor("visitorName", {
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
    columnHelper.accessor("visitorType", {
      enableColumnFilter: false,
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
    }),
    columnHelper.accessor("direction", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Direction" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <Badge variant={value === "ENTRY" ? "default" : "outline"}>
            {value}
          </Badge>
        );
      },
      meta: {
        label: "Direction",
        variant: "select",
        options: DIRECTION_OPTIONS,
      },
    }),
    columnHelper.accessor("mobile", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Mobile" />
      ),
    }),
    columnHelper.accessor("timestamp", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Timestamp" />
      ),
      cell: ({ getValue }) =>
        new Date(getValue()).toLocaleString(undefined, {
          dateStyle: "medium",
          timeStyle: "short",
        }),
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`View ${row.original.visitorName}`}
            onClick={() => onView(row.original)}
          >
            <EyeIcon className="size-4" />
          </Button>
        </div>
      ),
    }),
  ] as ColumnDef<DataTableFeatures, VisitorLogEventRow, unknown>[];
}
