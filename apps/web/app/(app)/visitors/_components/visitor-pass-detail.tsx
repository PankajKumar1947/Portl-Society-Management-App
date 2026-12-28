"use client";

import { useMemo, useState } from "react";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  FileTextIcon,
  HomeIcon,
  PhoneIcon,
  QrCodeIcon,
  UserIcon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetVisitorDetail,
  useGetVisitorVisits,
  useUpdateVisitorStatus,
} from "@repo/operations";
import {
  PURPOSE_OPTIONS,
  VISITOR_STATUS,
  VISITOR_TYPE_OPTIONS,
} from "@repo/schema";
import { DataTable } from "@/components/data-table/data-table";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import {
  visitorEventsColumns,
  type VisitorScanEventRow,
} from "./visitor-events-columns";

function getStatusBadgeVariant(
  status: string,
): "default" | "secondary" | "outline" {
  if (status === "approved" || status === "active") return "default";
  if (status === "pending") return "secondary";
  return "outline";
}

function formatDateTime(value?: string) {
  if (!value) return undefined;
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function VisitorPassDetail({ logId }: { logId: string }) {
  const { isResident } = useAppAccessControl();
  const {
    data: visitor,
    isLoading,
    error,
    refetch,
  } = useGetVisitorDetail(logId, { enabled: Boolean(logId) });
  const { data: visits = [] } = useGetVisitorVisits(logId, {
    enabled: Boolean(logId),
  });
  const { mutate: updateStatus } = useUpdateVisitorStatus(logId);
  const [pendingAction, setPendingAction] = useState<
    "approve" | "decline" | null
  >(null);

  const scanEvents = useMemo<VisitorScanEventRow[]>(() => {
    const events: VisitorScanEventRow[] = [];
    for (const visit of visits) {
      for (const entry of visit.entries ?? []) {
        if (entry.enteredAt) {
          events.push({
            id: `${visit.logId}-entry-${entry.enteredAt}`,
            timestamp: entry.enteredAt,
            action: "ENTRY",
          });
        }
        if (entry.exitedAt) {
          events.push({
            id: `${visit.logId}-exit-${entry.exitedAt}`,
            timestamp: entry.exitedAt,
            action: "EXIT",
          });
        }
      }
    }
    return events.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  }, [visits]);

  const { table: eventsTable } = useDataTable({
    data: scanEvents,
    columns: visitorEventsColumns,
    getRowId: (row) => row.id,
    isFetching: isLoading,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 5 },
    },
  });

  if (isLoading && !visitor) {
    return <PageLoadingSkeleton />;
  }

  if (error || !visitor) {
    return (
      <StatusStateCard
        title="Unable to load visitor pass"
        description="We could not fetch this visitor pass right now."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const typeLabel =
    VISITOR_TYPE_OPTIONS.find((opt) => opt.value === visitor.type)?.label ??
    visitor.type.replace(/_/g, " ");
  const purposeLabel =
    PURPOSE_OPTIONS.find((opt) => opt.value === visitor.purpose)?.label ??
    visitor.purpose;
  const isPendingStatus = visitor.status === VISITOR_STATUS.PENDING;
  const passCode = visitor.passCode || visits[0]?.passCode;
  const mobile =
    visitor.mobile ||
    visitor.visitor?.mobile ||
    visits[0]?.mobile ||
    visits[0]?.visitor?.mobile;

  const handleCopyPassCode = async () => {
    if (!passCode) return;
    try {
      await navigator.clipboard.writeText(passCode);
      toast.success("Pass code copied to clipboard.");
    } catch {
      toast.error("Could not copy pass code.");
    }
  };

  const handleApprove = () => {
    setPendingAction("approve");
    updateStatus(VISITOR_STATUS.APPROVED, {
      onSuccess: () => toast.success("Visitor approved."),
      onSettled: () => setPendingAction(null),
    });
  };

  const handleDecline = () => {
    setPendingAction("decline");
    updateStatus(VISITOR_STATUS.REJECTED, {
      onSuccess: () => toast.success("Visitor declined."),
      onSettled: () => setPendingAction(null),
    });
  };

  const headerActions =
    isPendingStatus && isResident ? (
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="danger"
          disabled={pendingAction !== null}
          onClick={handleDecline}
        >
          <XIcon className="size-4" />
          <span>
            {pendingAction === "decline" ? "Declining..." : "Decline"}
          </span>
        </Button>
        <Button
          type="button"
          disabled={pendingAction !== null}
          onClick={handleApprove}
        >
          <CheckIcon className="size-4" />
          <span>
            {pendingAction === "approve" ? "Approving..." : "Approve"}
          </span>
        </Button>
      </div>
    ) : undefined;

  return (
    <PageShell
      title="Visitor Pass"
      description="View pass validity, approval status, and gate scan history."
      action={headerActions}
      variant="plain"
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
                <UserIcon className="size-7" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-xl">{visitor.name}</CardTitle>
                  <Badge variant="secondary">{typeLabel}</Badge>
                  <Badge variant={getStatusBadgeVariant(visitor.status)}>
                    {visitor.status}
                  </Badge>
                </div>
                {passCode ? (
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span>Pass code:</span>
                    <Badge variant="outline" className="font-mono font-semibold">
                      {passCode}
                    </Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        void handleCopyPassCode();
                      }}
                    >
                      <CopyIcon className="size-3.5" />
                      <span>Copy</span>
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>
          </CardHeader>
        </Card>

        <InfoGrid columns={2}>
          <InfoSection
            title="Visitor Information"
            description="Contact, purpose, and flat details."
            icon={<FileTextIcon className="size-4" />}
          >
            <InfoField
              icon={<PhoneIcon className="size-4" />}
              label="Mobile number"
              value={mobile}
              emptyFallback="Not provided"
            />
            <InfoField
              icon={<FileTextIcon className="size-4" />}
              label="Purpose"
              value={purposeLabel}
              emptyFallback="Not specified"
            />
            <InfoField
              icon={<HomeIcon className="size-4" />}
              label="Flat"
              value={
                visitor.flat?.flatNumber
                  ? `Flat ${visitor.flat.flatNumber}`
                  : undefined
              }
              emptyFallback="N/A"
            />
          </InfoSection>

          <InfoSection
            title="Pass Validity"
            description="Schedule and gate code verification."
            icon={<QrCodeIcon className="size-4" />}
          >
            <InfoField
              icon={<QrCodeIcon className="size-4" />}
              label="Pass code"
              value={passCode}
              emptyFallback="Not issued"
            />
            <InfoField
              icon={<CalendarIcon className="size-4" />}
              label="Valid from"
              value={formatDateTime(visitor.validFrom)}
              emptyFallback="Immediate"
            />
            <InfoField
              icon={<ClockIcon className="size-4" />}
              label="Valid until"
              value={formatDateTime(visitor.validTo)}
              emptyFallback="Not set"
            />
          </InfoSection>
        </InfoGrid>

        <InfoSection
          title="Entry & Exit History"
          description="Gate scan timestamps for this pass."
          icon={<ClockIcon className="size-4" />}
        >
          {scanEvents.length > 0 ? (
            <DataTable
              table={eventsTable}
              aria-label="Visitor entry and exit history"
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              No gate entry or exit scans recorded yet.
            </p>
          )}
        </InfoSection>
      </div>
    </PageShell>
  );
}
