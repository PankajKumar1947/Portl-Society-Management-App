"use client";

import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import {
  EyeIcon,
  PencilIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import {
  NOTICE_STATUS_OPTIONS,
  RECIPIENT_OPTIONS,
  type NoticeData,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { formatDate } from "@/lib/format";

const columnHelper = createColumnHelper<DataTableFeatures, NoticeData>();

function getStatusBadgeVariant(
  status: NoticeData["status"],
): "default" | "secondary" | "outline" {
  return status === "published" ? "default" : "secondary";
}

function getRecipientLabel(value: string): string {
  return (
    RECIPIENT_OPTIONS.find((opt) => opt.value === value)?.label ?? value
  );
}

export function getNoticesColumns({
  towerNameMap,
  canUpdate,
  canDelete,
  onView,
  onEdit,
  onPublish,
  onDelete,
}: {
  towerNameMap: Map<string, string>;
  canUpdate: boolean;
  canDelete: boolean;
  onView: (notice: NoticeData) => void;
  onEdit: (notice: NoticeData) => void;
  onPublish: (notice: NoticeData) => void;
  onDelete: (notice: NoticeData) => void;
}): ColumnDef<DataTableFeatures, NoticeData, unknown>[] {
  return [
    columnHelper.accessor("title", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Title" />
      ),
      cell: ({ row, getValue }) => (
        <button
          type="button"
          onClick={() => onView(row.original)}
          className="text-left font-medium text-foreground hover:underline"
        >
          {getValue()}
        </button>
      ),
    }),
    columnHelper.accessor((row) => row.recipient.join(","), {
      id: "recipient",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Recipients" />
      ),
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.recipient.map((item) => (
            <Badge key={item} variant="outline">
              {getRecipientLabel(item)}
            </Badge>
          ))}
        </div>
      ),
      filterFn: (row, _id, filterValue) => {
        if (!Array.isArray(filterValue) || filterValue.length === 0) {
          return true;
        }
        return filterValue.some((val) =>
          row.original.recipient.includes(val),
        );
      },
      meta: {
        label: "Recipients",
        variant: "select",
        options: [...RECIPIENT_OPTIONS],
      },
    }),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const label =
          NOTICE_STATUS_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant={getStatusBadgeVariant(value)}>{label}</Badge>;
      },
      meta: {
        label: "Status",
        variant: "select",
        options: [...NOTICE_STATUS_OPTIONS],
      },
    }),
    columnHelper.accessor(
      (row) => {
        if (!row.towerIds || row.towerIds.length === 0) {
          return "All towers";
        }
        const names = row.towerIds
          .map((id) => towerNameMap.get(id))
          .filter((name): name is string => Boolean(name));
        if (names.length === 0) {
          return `${row.towerIds.length} tower${row.towerIds.length === 1 ? "" : "s"}`;
        }
        if (names.length <= 2) {
          return names.join(", ");
        }
        return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
      },
      {
        id: "towers",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Towers" />
        ),
      },
    ),
    columnHelper.accessor(
      (row) => row.publishedOn || row.createdAt || "",
      {
        id: "date",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Date" />
        ),
        cell: ({ getValue }) => {
          const value = getValue();
          return value ? formatDate(value, { month: "short" }) : "—";
        },
      },
    ),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const notice = row.original;
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`View ${notice.title}`}
              onClick={() => onView(notice)}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canUpdate && notice.status === "draft" ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Publish ${notice.title}`}
                onClick={() => onPublish(notice)}
              >
                <SendIcon className="size-4" />
              </Button>
            ) : null}
            {canUpdate ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Edit ${notice.title}`}
                onClick={() => onEdit(notice)}
              >
                <PencilIcon className="size-4" />
              </Button>
            ) : null}
            {canDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Delete ${notice.title}`}
                onClick={() => onDelete(notice)}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, NoticeData, unknown>[];
}
