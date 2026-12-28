"use client";

import * as React from "react";
import { CheckCheckIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useGetNotifications,
  useGetUnreadCount,
  useMarkAllAsRead,
  useMarkAsRead,
} from "@repo/operations";
import type { NotificationData } from "@repo/schema";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useDataTable } from "@/hooks/use-data-table";
import { NotificationDetailDialog } from "./notification-detail-dialog";
import { getNotificationsColumns } from "./notifications-columns";

export function NotificationsList() {
  const [markingId, setMarkingId] = React.useState<string | null>(null);
  const [viewingNotification, setViewingNotification] =
    React.useState<NotificationData | null>(null);
  const {
    data: notifications,
    isLoading,
    error,
    refetch,
  } = useGetNotifications({ limit: 100 });
  const { data: unreadCount = 0 } = useGetUnreadCount();
  const { mutate: markAsRead } = useMarkAsRead();
  const { mutate: markAllAsRead, isPending: isMarkingAll } =
    useMarkAllAsRead();

  const handleMarkAsRead = React.useCallback(
    (notification: NotificationData) => {
      setMarkingId(notification.notificationId);
      markAsRead(notification.notificationId, {
        onSuccess: () => {
          toast.success("Notification marked as read.");
        },
        onSettled: () => {
          setMarkingId(null);
        },
      });
    },
    [markAsRead],
  );

  const handleMarkAllAsRead = () => {
    markAllAsRead(undefined, {
      onSuccess: () => {
        toast.success("All notifications marked as read.");
      },
    });
  };

  const handleView = React.useCallback(
    (notification: NotificationData) => {
      setViewingNotification(notification);
      if (!notification.read) {
        markAsRead(notification.notificationId);
      }
    },
    [markAsRead],
  );

  const columns = React.useMemo(
    () =>
      getNotificationsColumns({
        isMarkingId: markingId,
        onMarkAsRead: handleMarkAsRead,
        onView: handleView,
      }),
    [markingId, handleMarkAsRead, handleView],
  );

  const { table } = useDataTable({
    data: notifications,
    columns,
    getRowId: (row) => row.notificationId,
    enableGlobalFilter: true,
    isFetching: isLoading,
    error,
    onRetry: () => {
      void refetch();
    },
    initialState: {
      pagination: { pageIndex: 0, pageSize: 15 },
    },
  });

  return (
    <PageShell
      title="Notifications"
      description="Stay up to date with visitor requests, approvals, and society updates."
      action={
        unreadCount > 0 ? (
          <Button
            type="button"
            variant="outline"
            disabled={isMarkingAll}
            onClick={handleMarkAllAsRead}
          >
            <CheckCheckIcon className="size-4" />
            <span>
              {isMarkingAll
                ? "Marking..."
                : `Mark all read (${unreadCount})`}
            </span>
          </Button>
        ) : undefined
      }
    >
      <DataTable table={table} aria-label="Notifications">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search notifications..."
        />
      </DataTable>

      <NotificationDetailDialog
        notification={viewingNotification}
        open={viewingNotification !== null}
        onOpenChange={(open) => {
          if (!open) setViewingNotification(null);
        }}
      />
    </PageShell>
  );
}
