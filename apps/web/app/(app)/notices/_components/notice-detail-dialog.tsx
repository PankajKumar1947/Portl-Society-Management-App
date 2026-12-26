"use client";

import {
  BuildingIcon,
  CalendarIcon,
  FileTextIcon,
  PencilIcon,
  SendIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import {
  NOTICE_STATUS_OPTIONS,
  RECIPIENT_OPTIONS,
  type NoticeData,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";

function getStatusBadgeVariant(
  status: NoticeData["status"],
): "default" | "secondary" | "outline" {
  return status === "published" ? "default" : "secondary";
}

export function NoticeDetailDialog({
  notice,
  open,
  onOpenChange,
  towerNameMap,
  canUpdate = false,
  onEdit,
  onPublish,
}: {
  notice: NoticeData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  towerNameMap: Map<string, string>;
  canUpdate?: boolean;
  onEdit?: (notice: NoticeData) => void;
  onPublish?: (notice: NoticeData) => void;
}) {
  const statusLabel = notice
    ? (NOTICE_STATUS_OPTIONS.find((opt) => opt.value === notice.status)
        ?.label ?? notice.status)
    : "";

  const recipientLabels = notice
    ? notice.recipient.map(
        (item) =>
          RECIPIENT_OPTIONS.find((opt) => opt.value === item)?.label ?? item,
      )
    : [];

  const targetTowersText =
    notice?.towerIds && notice.towerIds.length > 0
      ? notice.towerIds
          .map((id) => towerNameMap.get(id) ?? id)
          .join(", ")
      : "All towers";

  const publisherName = notice?.publisher
    ? `${notice.publisher.firstName ?? ""} ${notice.publisher.lastName ?? ""}`.trim() ||
      notice.publisher.email
    : undefined;

  return (
    <BaseModal
      open={open && notice !== null}
      onOpenChange={onOpenChange}
      title={notice?.title ?? "Notice Details"}
      description="Notice summary, target audience, and publication status."
      size="lg"
      footer={
        notice ? (
          <>
            {canUpdate && onEdit ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onOpenChange(false);
                  onEdit(notice);
                }}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
              </Button>
            ) : null}
            {canUpdate && notice.status === "draft" && onPublish ? (
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  onOpenChange(false);
                  onPublish(notice);
                }}
              >
                <SendIcon className="size-3.5" />
                <span>Publish</span>
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </>
        ) : null
      }
    >
      {notice ? (
        <div className="flex flex-col gap-4">
          <InfoSection
            variant="muted"
            size="compact"
            icon={<FileTextIcon />}
            title="Announcement"
          >
            <InfoField
              variant="stacked"
              label="Message"
              value={
                <span className="whitespace-pre-line font-normal">
                  {notice.description}
                </span>
              }
            />
          </InfoSection>

          <InfoSection
            variant="outline"
            size="compact"
            icon={<UsersIcon />}
            title="Audience & Timeline"
          >
            <InfoGrid columns={2}>
              <InfoField
                variant="pill"
                label="Status"
                value={
                  <Badge variant={getStatusBadgeVariant(notice.status)}>
                    {statusLabel}
                  </Badge>
                }
              />
              <InfoField
                variant="pill"
                icon={<UsersIcon className="size-4" />}
                label="Recipients"
                value={recipientLabels.join(", ")}
              />
              <InfoField
                variant="pill"
                icon={<BuildingIcon className="size-4" />}
                label="Target towers"
                value={targetTowersText}
              />
              <InfoField
                variant="pill"
                icon={<CalendarIcon className="size-4" />}
                label="Created on"
                value={
                  notice.createdAt
                    ? formatDate(notice.createdAt, { month: "short" })
                    : undefined
                }
                emptyFallback="—"
              />
              <InfoField
                variant="pill"
                icon={<CalendarIcon className="size-4" />}
                label="Published on"
                value={
                  notice.publishedOn
                    ? formatDate(notice.publishedOn, { month: "short" })
                    : undefined
                }
                emptyFallback="Not published yet"
              />
              {publisherName ? (
                <InfoField
                  variant="pill"
                  icon={<UserIcon className="size-4" />}
                  label="Created by"
                  value={publisherName}
                />
              ) : null}
            </InfoGrid>
          </InfoSection>
        </div>
      ) : null}
    </BaseModal>
  );
}
