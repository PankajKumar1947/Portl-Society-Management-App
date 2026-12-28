"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import { useDeleteGuard, useGetGuards } from "@repo/operations";
import { AclResource, type GuardData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import { GuardFormDialog } from "./guard-form-dialog";
import { getGuardsColumns } from "./guards-columns";

export function GuardsList() {
  const { can } = useAppAccessControl();
  const [createOpen, setCreateOpen] = React.useState(false);
  const [deletingGuard, setDeletingGuard] = React.useState<GuardData | null>(
    null,
  );

  const { data: guards, isLoading, error, refetch } = useGetGuards();

  const { mutate: deleteGuard, isPending: isDeleting } = useDeleteGuard(
    deletingGuard?.guardId ?? "",
  );

  const canCreate = can(AclResource.GUARDS, "create");
  const canDelete = can(AclResource.GUARDS, "delete");

  const columns = React.useMemo(
    () =>
      getGuardsColumns({
        canDelete,
        onDelete: setDeletingGuard,
      }),
    [canDelete],
  );

  const { table } = useDataTable({
    data: guards,
    columns,
    getRowId: (row) => row.guardId,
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

  const handleConfirmDelete = () => {
    if (!deletingGuard) return;
    const name =
      `${deletingGuard.userDetails?.firstName ?? ""} ${deletingGuard.userDetails?.lastName ?? ""}`.trim();
    deleteGuard(undefined, {
      onSuccess: () => {
        toast.success(`${name || "Guard"} removed.`);
        setDeletingGuard(null);
      },
    });
  };

  return (
    <PageShell
      title="Security Guards"
      description="Manage gate personnel, shift schedules, and police verification."
      action={
        canCreate ? (
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="size-4" />
            <span>Add guard</span>
          </Button>
        ) : undefined
      }
    >
      <DataTable table={table} aria-label="Security guards">
        <DataTableToolbar table={table} globalFilterPlaceholder="Search guards..." />
      </DataTable>

      <GuardFormDialog
        mode="create"
        open={createOpen}
        onOpenChange={setCreateOpen}
      />

      <ConfirmModal
        open={deletingGuard !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingGuard(null);
        }}
        title="Remove guard"
        description={`Are you sure you want to remove ${`${deletingGuard?.userDetails?.firstName ?? ""} ${deletingGuard?.userDetails?.lastName ?? ""}`.trim() || "this guard"}?`}
        confirmLabel={isDeleting ? "Removing..." : "Remove"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </PageShell>
  );
}
