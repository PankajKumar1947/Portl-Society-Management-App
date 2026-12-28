"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import {
  EyeIcon,
  LockIcon,
  PencilIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import {
  POLL_STATUS_OPTIONS,
  RECIPIENT_OPTIONS,
  type PollData,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { formatDate } from "@/lib/format";

const columnHelper = createColumnHelper<DataTableFeatures, PollData>();

function getStatusBadgeVariant(
  status: PollData["status"],
): "default" | "secondary" | "outline" {
  if (status === "published") return "default";
  if (status === "draft") return "secondary";
  return "outline";
}

function getRecipientLabel(value: string): string {
  return RECIPIENT_OPTIONS.find((opt) => opt.value === value)?.label ?? value;
}

export function getPollsColumns({
  canUpdate,
  canDelete,
  onEdit,
  onPublish,
  onClose,
  onDelete,
}: {
  canUpdate: boolean;
  canDelete: boolean;
  onEdit: (poll: PollData) => void;
  onPublish: (poll: PollData) => void;
  onClose: (poll: PollData) => void;
  onDelete: (poll: PollData) => void;
}): ColumnDef<DataTableFeatures, PollData, unknown>[] {
  return [
    columnHelper.accessor("question", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Question" />
      ),
      cell: ({ row, getValue }) => (
        <Link
          href={`/polls/${row.original.pollId}`}
          className="font-medium text-foreground hover:underline"
        >
          {getValue()}
        </Link>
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
        return filterValue.some((val) => row.original.recipient.includes(val));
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
          POLL_STATUS_OPTIONS.find((opt) => opt.value === value)?.label ??
          value;
        return <Badge variant={getStatusBadgeVariant(value)}>{label}</Badge>;
      },
      meta: {
        label: "Status",
        variant: "select",
        options: [...POLL_STATUS_OPTIONS],
      },
    }),
    columnHelper.accessor("choiceType", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Choice Type" />
      ),
      cell: ({ getValue }) => (
        <span>{getValue() === "multi" ? "Multiple" : "Single"}</span>
      ),
    }),
    columnHelper.accessor("expiresAt", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Expires" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return value ? formatDate(value, { month: "short" }) : "—";
      },
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const poll = row.original;
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              aria-label={`View ${poll.question}`}
              render={<Link href={`/polls/${poll.pollId}`} />}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canUpdate && poll.status === "draft" ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Publish ${poll.question}`}
                onClick={() => onPublish(poll)}
              >
                <SendIcon className="size-4" />
              </Button>
            ) : null}
            {canUpdate && poll.status === "published" ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Close ${poll.question}`}
                onClick={() => onClose(poll)}
              >
                <LockIcon className="size-4" />
              </Button>
            ) : null}
            {canUpdate ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Edit ${poll.question}`}
                onClick={() => onEdit(poll)}
              >
                <PencilIcon className="size-4" />
              </Button>
            ) : null}
            {canDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Delete ${poll.question}`}
                onClick={() => onDelete(poll)}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, PollData, unknown>[];
}
