"use client";

import * as React from "react";
import { QrCodeIcon } from "lucide-react";
import { useGetVisitorLogs } from "@repo/operations";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useDataTable } from "@/hooks/use-data-table";
import { VisitorLogDetailDialog } from "./visitor-log-detail-dialog";
import {
  getVisitorLogsColumns,
  type VisitorLogEventRow,
} from "./visitor-logs-columns";
import { VisitorScanDialog } from "./visitor-scan-dialog";

export function VisitorLogsList() {
  const [scanOpen, setScanOpen] = React.useState(false);
  const [selectedLog, setSelectedLog] =
    React.useState<VisitorLogEventRow | null>(null);
  const { data: logs = [], isLoading, error, refetch } = useGetVisitorLogs();

  const events = React.useMemo<VisitorLogEventRow[]>(() => {
    const rows: VisitorLogEventRow[] = [];
    for (const log of logs) {
      const mobile = log.mobile || log.visitor?.mobile || "—";
      for (const entry of log.entries ?? []) {
        if (entry.enteredAt) {
          rows.push({
            id: `${log.logId}-entry-${entry.enteredAt}`,
            logId: log.logId,
            visitorName: log.name,
            visitorType: log.type,
            mobile,
            passCode: log.passCode,
            status: log.status,
            direction: "ENTRY",
            timestamp: entry.enteredAt,
          });
        }
        if (entry.exitedAt) {
          rows.push({
            id: `${log.logId}-exit-${entry.exitedAt}`,
            logId: log.logId,
            visitorName: log.name,
            visitorType: log.type,
            mobile,
            passCode: log.passCode,
            status: log.status,
            direction: "EXIT",
            timestamp: entry.exitedAt,
          });
        }
      }
    }
    return rows.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  }, [logs]);

  const columns = React.useMemo(
    () => getVisitorLogsColumns({ onView: setSelectedLog }),
    [],
  );

  const { table } = useDataTable({
    data: events,
    columns,
    getRowId: (row) => row.id,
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
      title="Gate Logs"
      description="Chronological audit trail of visitor and resident gate entry and exit scans."
      action={
        <Button type="button" onClick={() => setScanOpen(true)}>
          <QrCodeIcon className="size-4" />
          <span>Scan pass</span>
        </Button>
      }
    >
      <DataTable table={table} aria-label="Visitor gate logs">
        <DataTableToolbar table={table} globalFilterPlaceholder="Search logs..." />
      </DataTable>

      <VisitorScanDialog open={scanOpen} onOpenChange={setScanOpen} />

      <VisitorLogDetailDialog
        log={selectedLog}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null);
        }}
      />
    </PageShell>
  );
}
