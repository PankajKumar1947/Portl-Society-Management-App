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
import { Button } from "@/components/ui/button";
import { useDataTable } from "@/hooks/use-data-table";
import { getNotificationsColumns } from "./notifications-columns";

export function NotificationsList() {
  const [markingId, setMarkingId] = React.useState<string | null>(null);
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

  const columns = React.useMemo(
    () =>
      getNotificationsColumns({
        isMarkingId: markingId,
        onMarkAsRead: handleMarkAsRead,
      }),
    [markingId, handleMarkAsRead],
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
    <DataTable table={table} aria-label="Notifications">
      <DataTableToolbar
        table={table}
        globalFilterPlaceholder="Search notifications..."
      >
        {unreadCount > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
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
        ) : null}
      </DataTableToolbar>
    </DataTable>
  );
}
