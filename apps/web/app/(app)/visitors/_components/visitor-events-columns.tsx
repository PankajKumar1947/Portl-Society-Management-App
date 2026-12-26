"use client";

import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import type { DataTableFeatures } from "@/lib/data-table-features";

export type VisitorScanEventRow = {
  id: string;
  action: "ENTRY" | "EXIT";
  timestamp: string;
};

const columnHelper = createColumnHelper<
  DataTableFeatures,
  VisitorScanEventRow
>();

export const visitorEventsColumns = [
  columnHelper.accessor("action", {
    enableColumnFilter: false,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} label="Direction" />
    ),
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <Badge variant={value === "ENTRY" ? "default" : "secondary"}>
          {value}
        </Badge>
      );
    },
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
] as ColumnDef<DataTableFeatures, VisitorScanEventRow, unknown>[];
