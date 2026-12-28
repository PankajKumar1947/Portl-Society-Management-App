"use client";

import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { CheckIcon, EyeIcon } from "lucide-react";
import {
  NOTIFICATION_TYPES,
  type NotificationData,
  type NotificationType,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<DataTableFeatures, NotificationData>();

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  visitor_request: "Visitor Request",
  visitor_approved: "Visitor Approved",
  visitor_rejected: "Visitor Rejected",
  general: "General",
};

const TYPE_OPTIONS = NOTIFICATION_TYPES.map((type) => ({
  label: NOTIFICATION_TYPE_LABELS[type],
  value: type,
}));

const READ_STATUS_OPTIONS = [
  { label: "Unread", value: "unread" },
  { label: "Read", value: "read" },
] as const;

function getTypeBadgeVariant(
  type: NotificationType,
): "default" | "secondary" | "outline" | "destructive" {
  if (type === "visitor_approved") return "default";
  if (type === "visitor_request") return "secondary";
  if (type === "visitor_rejected") return "destructive";
  return "outline";
}

export function getNotificationsColumns({
  isMarkingId,
  onMarkAsRead,
  onView,
}: {
  isMarkingId: string | null;
  onMarkAsRead: (notification: NotificationData) => void;
  onView: (notification: NotificationData) => void;
}): ColumnDef<DataTableFeatures, NotificationData, unknown>[] {
  return [
    columnHelper.accessor((row) => `${row.title} ${row.body}`, {
      id: "notification",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Notification" />
      ),
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex min-w-112 max-w-3xl items-start gap-2.5 py-0.5 whitespace-normal">
            <span
              className={cn(
                "mt-1.5 size-2 shrink-0 rounded-full",
                item.read ? "bg-transparent" : "bg-primary",
              )}
              aria-hidden
            />
            <div className="flex flex-col gap-0.5">
              <span
                className={cn(
                  "text-sm text-foreground",
                  !item.read ? "font-semibold" : "font-medium",
                )}
              >
                {item.title}
              </span>
              <span className="line-clamp-2 text-xs text-muted-foreground">
                {item.body}
              </span>
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor("type", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Type" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <Badge variant={getTypeBadgeVariant(value)}>
            {NOTIFICATION_TYPE_LABELS[value]}
          </Badge>
        );
      },
      meta: {
        label: "Type",
        variant: "select",
        options: TYPE_OPTIONS,
      },
    }),
    columnHelper.accessor((row) => (row.read ? "read" : "unread"), {
      id: "status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ row }) => (
        <Badge variant={row.original.read ? "outline" : "default"}>
          {row.original.read ? "Read" : "Unread"}
        </Badge>
      ),
      meta: {
        label: "Status",
        variant: "select",
        options: [...READ_STATUS_OPTIONS],
      },
    }),
    columnHelper.accessor((row) => row.createdAt ?? "", {
      id: "createdAt",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Received" />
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
        const item = row.original;
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`View "${item.title}"`}
              onClick={() => onView(item)}
            >
              <EyeIcon className="size-4" />
            </Button>
            {item.read ? null : (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={isMarkingId === item.notificationId}
                aria-label={`Mark "${item.title}" as read`}
                onClick={() => onMarkAsRead(item)}
              >
                <CheckIcon className="size-4 text-primary" />
              </Button>
            )}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, NotificationData, unknown>[];
}
