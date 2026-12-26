"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteComplaint,
  useGetComplaints,
} from "@repo/operations";
import { AclResource, type ComplaintData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import { getComplaintsColumns } from "./complaints-columns";
import { CreateComplaintDialog } from "./create-complaint-dialog";

export function ComplaintsList() {
  const { can } = useAppAccessControl();
  const [createOpen, setCreateOpen] = React.useState(false);
  const [deletingComplaint, setDeletingComplaint] =
    React.useState<ComplaintData | null>(null);

  const { data: complaints, isLoading, error, refetch } = useGetComplaints();

  const { mutate: deleteComplaint, isPending: isDeleting } =
    useDeleteComplaint(deletingComplaint?.complaintId ?? "");

  const canCreate = can(AclResource.COMPLAINTS, "create");
  const canDelete = can(AclResource.COMPLAINTS, "delete");

  const columns = React.useMemo(
    () =>
      getComplaintsColumns({
        canDelete,
        onDelete: setDeletingComplaint,
      }),
    [canDelete],
  );

  const { table } = useDataTable({
    data: complaints,
    columns,
    getRowId: (row) => row.complaintId,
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
    if (!deletingComplaint) return;
    deleteComplaint(undefined, {
      onSuccess: () => {
        toast.success(`"${deletingComplaint.subject}" deleted.`);
        setDeletingComplaint(null);
      },
    });
  };

  return (
    <>
      <DataTable table={table} aria-label="Society complaints">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search complaints..."
        >
          {canCreate ? (
            <Button
              type="button"
              size="sm"
              onClick={() => setCreateOpen(true)}
            >
              <PlusIcon className="size-4" />
              <span>New complaint</span>
            </Button>
          ) : null}
        </DataTableToolbar>
      </DataTable>

      {createOpen ? (
        <CreateComplaintDialog open={createOpen} onOpenChange={setCreateOpen} />
      ) : null}

      <ConfirmModal
        open={deletingComplaint !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingComplaint(null);
        }}
        title="Delete complaint"
        description={`Are you sure you want to delete "${deletingComplaint?.subject ?? "this complaint"}"?`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
