"use client";

import {
  CalendarIcon,
  CircleCheckIcon,
  FileTextIcon,
  TagIcon,
} from "lucide-react";
import type { NotificationData } from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { NOTIFICATION_TYPE_LABELS } from "./notifications-columns";

export function NotificationDetailDialog({
  notification,
  open,
  onOpenChange,
}: {
  notification: NotificationData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <BaseModal
      open={open && notification !== null}
      onOpenChange={onOpenChange}
      title={notification?.title ?? "Notification"}
      description="Notification details and delivery status."
      size="md"
      footer={
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
        >
          Close
        </Button>
      }
    >
      {notification ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-ink">
              <FileTextIcon />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-foreground">Message</h3>
              <p className="text-sm whitespace-pre-line text-foreground">
                {notification.body}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-border pt-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-muted-foreground">
                <TagIcon className="size-4" />
                Type
              </span>
              <Badge variant="outline">
                {NOTIFICATION_TYPE_LABELS[notification.type]}
              </Badge>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-muted-foreground">
                <CircleCheckIcon className="size-4" />
                Status
              </span>
              <Badge variant={notification.read ? "outline" : "default"}>
                {notification.read ? "Read" : "Unread"}
              </Badge>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-muted-foreground">
                <CalendarIcon className="size-4" />
                Received
              </span>
              <span className="font-medium text-foreground">
                {notification.createdAt
                  ? formatDate(notification.createdAt, { month: "short" })
                  : "—"}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </BaseModal>
  );
}
