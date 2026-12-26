"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { VISITOR_TYPE_OPTIONS } from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { InfoField, InfoGrid } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { VisitorLogEventRow } from "./visitor-logs-columns";

export function VisitorLogDetailDialog({
  log,
  onOpenChange,
}: {
  log: VisitorLogEventRow | null;
  onOpenChange: (open: boolean) => void;
}) {
  const typeLabel = log
    ? (VISITOR_TYPE_OPTIONS.find((opt) => opt.value === log.visitorType)
        ?.label ?? log.visitorType.replace(/_/g, " "))
    : "";

  const formattedTime = log
    ? new Date(log.timestamp).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "";

  return (
    <BaseModal
      open={log !== null}
      onOpenChange={onOpenChange}
      title={log?.visitorName ?? "Gate Log Details"}
      description="Gate scan event and pass summary."
      size="md"
      footer={
        log ? (
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            onClick={() => onOpenChange(false)}
            render={<Link href={`/visitors/${log.logId}`} />}
          >
            <span>View full pass</span>
            <ArrowRightIcon className="size-3.5" />
          </Button>
        ) : null
      }
    >
      {log ? (
        <InfoGrid columns={2}>
          <InfoField
            variant="card"
            label="Direction"
            value={
              <Badge variant={log.direction === "ENTRY" ? "default" : "outline"}>
                {log.direction}
              </Badge>
            }
          />
          <InfoField variant="card" label="Timestamp" value={formattedTime} />
          <InfoField variant="card" label="Type" value={typeLabel} />
          <InfoField variant="card" label="Mobile" value={log.mobile} />
          <InfoField
            variant="card"
            label="Pass code"
            value={log.passCode}
            emptyFallback="Not issued"
          />
          <InfoField
            variant="card"
            label="Status"
            value={log.status}
            emptyFallback="—"
          />
        </InfoGrid>
      ) : null}
    </BaseModal>
  );
}
