"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import { useDeleteResident, useGetResidents } from "@repo/operations";
import { AclResource, type ResidentData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import { ResidentFormDialog } from "./resident-form-dialog";
import { getResidentsColumns } from "./residents-columns";

export function ResidentsList() {
  const { can } = useAppAccessControl();
  const [createOpen, setCreateOpen] = React.useState(false);
  const [deletingResident, setDeletingResident] =
    React.useState<ResidentData | null>(null);

  const {
    data: residents,
    isLoading,
    error,
    refetch,
  } = useGetResidents(undefined, {});

  const { mutate: deleteResident, isPending: isDeleting } = useDeleteResident(
    deletingResident?.residentId ?? "",
  );

  const canCreate = can(AclResource.RESIDENTS, "create");
  const canDelete = can(AclResource.RESIDENTS, "delete");

  const columns = React.useMemo(
    () =>
      getResidentsColumns({
        canDelete,
        onDelete: setDeletingResident,
      }),
    [canDelete],
  );

  const { table } = useDataTable({
    data: residents,
    columns,
    getRowId: (row) => row.residentId,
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
    if (!deletingResident) return;
    const name = `${deletingResident.userDetails?.firstName ?? ""} ${deletingResident.userDetails?.lastName ?? ""}`.trim();
    deleteResident(undefined, {
      onSuccess: () => {
        toast.success(`${name || "Resident"} removed.`);
        setDeletingResident(null);
      },
    });
  };

  return (
    <PageShell
      title="Residents Directory"
      description="View and manage society residents, flat allotments, and vehicles."
      action={
        canCreate ? (
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="size-4" />
            <span>Add resident</span>
          </Button>
        ) : undefined
      }
    >
      <DataTable table={table} aria-label="Residents directory">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search residents..."
        />
      </DataTable>

      <ResidentFormDialog
        mode="create"
        open={createOpen}
        onOpenChange={setCreateOpen}
      />

      <ConfirmModal
        open={deletingResident !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingResident(null);
        }}
        title="Remove resident"
        description={`Are you sure you want to remove ${`${deletingResident?.userDetails?.firstName ?? ""} ${deletingResident?.userDetails?.lastName ?? ""}`.trim() || "this resident"}?`}
        confirmLabel={isDeleting ? "Removing..." : "Remove"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </PageShell>
  );
}
