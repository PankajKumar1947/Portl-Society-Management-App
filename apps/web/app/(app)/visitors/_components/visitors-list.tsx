"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import { updateVisitorStatus, visitorQueries } from "@repo/api-client";
import { useGetVisitors } from "@repo/operations";
import { useQueryClient } from "@tanstack/react-query";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useDataTable } from "@/hooks/use-data-table";
import { CreateVisitorDialog } from "./create-visitor-dialog";
import { getVisitorsColumns } from "./visitors-columns";

export function VisitorsList() {
  const queryClient = useQueryClient();
  const [category, setCategory] = React.useState<"visitors" | "residents">(
    "visitors",
  );
  const [createOpen, setCreateOpen] = React.useState(false);
  const [updatingLogId, setUpdatingLogId] = React.useState<string | null>(null);

  const {
    data: visitors,
    isLoading,
    error,
    refetch,
  } = useGetVisitors({
    type: category === "residents" ? "residents" : undefined,
  });

  const handleUpdateStatus = React.useCallback(
    async (logId: string, status: "approved" | "rejected") => {
      setUpdatingLogId(logId);
      try {
        await updateVisitorStatus(logId, status);
        toast.success(
          status === "approved" ? "Visitor approved." : "Visitor declined.",
        );
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: visitorQueries.getVisitors.key,
          }),
          queryClient.invalidateQueries({
            queryKey: visitorQueries.getVisitorDetail(logId).key,
          }),
        ]);
      } finally {
        setUpdatingLogId(null);
      }
    },
    [queryClient],
  );

  const columns = React.useMemo(
    () =>
      getVisitorsColumns({
        onUpdateStatus: (logId, status) => {
          void handleUpdateStatus(logId, status);
        },
        updatingLogId,
      }),
    [handleUpdateStatus, updatingLogId],
  );

  const { table } = useDataTable({
    data: visitors,
    columns,
    getRowId: (row) => row.logId,
    enableGlobalFilter: true,
    isFetching: isLoading,
    error,
    onRetry: () => {
      void refetch();
    },
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
  });

  return (
    <PageShell
      title="Visitors & Gate Passes"
      description="Pre-approve guests, manage entry requests, and track gate activity."
      action={
        <Button type="button" onClick={() => setCreateOpen(true)}>
          <PlusIcon className="size-4" />
          <span>Add visitor</span>
        </Button>
      }
    >
      <DataTable table={table} aria-label="Visitors directory">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search visitors..."
          leading={
            <DataTableFacetedFilter
              title="Category"
              value={category}
              options={[
                { label: "Visitors", value: "visitors" },
                { label: "Residents & Family", value: "residents" },
              ]}
              onValueChange={(value) => {
                if (value === "visitors" || value === "residents") {
                  setCategory(value);
                }
              }}
            />
          }
        />
      </DataTable>

      <CreateVisitorDialog open={createOpen} onOpenChange={setCreateOpen} />
    </PageShell>
  );
}
