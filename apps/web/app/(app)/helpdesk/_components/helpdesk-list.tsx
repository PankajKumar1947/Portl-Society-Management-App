"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteHelpdeskTicket,
  useGetHelpdeskTickets,
  useResolveHelpdeskTicket,
} from "@repo/operations";
import { AclResource, type HelpdeskTicketData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import { CreateTicketDialog } from "./create-ticket-dialog";
import { getHelpdeskColumns } from "./helpdesk-columns";

export function HelpdeskList() {
  const { can } = useAppAccessControl();
  const [createOpen, setCreateOpen] = React.useState(false);
  const [resolvingTicket, setResolvingTicket] =
    React.useState<HelpdeskTicketData | null>(null);
  const [deletingTicket, setDeletingTicket] =
    React.useState<HelpdeskTicketData | null>(null);

  const { data: tickets, isLoading, error, refetch } = useGetHelpdeskTickets();

  const { mutate: resolveTicket, isPending: isResolving } =
    useResolveHelpdeskTicket(resolvingTicket?.ticketId ?? "");
  const { mutate: deleteTicket, isPending: isDeleting } =
    useDeleteHelpdeskTicket(deletingTicket?.ticketId ?? "");

  const canCreate = can(AclResource.HELPDESK_TICKETS, "create");
  const canUpdate = can(AclResource.HELPDESK_TICKETS, "update");
  const canDelete = can(AclResource.HELPDESK_TICKETS, "delete");

  const columns = React.useMemo(
    () =>
      getHelpdeskColumns({
        canUpdate,
        canDelete,
        onResolve: setResolvingTicket,
        onDelete: setDeletingTicket,
      }),
    [canUpdate, canDelete],
  );

  const { table } = useDataTable({
    data: tickets,
    columns,
    getRowId: (row) => row.ticketId,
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

  const handleConfirmResolve = () => {
    if (!resolvingTicket) return;
    resolveTicket(undefined, {
      onSuccess: () => {
        toast.success(`"${resolvingTicket.subject}" marked as resolved.`);
        setResolvingTicket(null);
      },
    });
  };

  const handleConfirmDelete = () => {
    if (!deletingTicket) return;
    deleteTicket(undefined, {
      onSuccess: () => {
        toast.success(`"${deletingTicket.subject}" deleted.`);
        setDeletingTicket(null);
      },
    });
  };

  return (
    <PageShell
      title="Helpdesk"
      description="Track maintenance requests, assign tickets, and manage resolution timelines."
      action={
        canCreate ? (
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="size-4" />
            <span>New ticket</span>
          </Button>
        ) : undefined
      }
    >
      <DataTable table={table} aria-label="Helpdesk tickets">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search tickets..."
        />
      </DataTable>

      {createOpen ? (
        <CreateTicketDialog open={createOpen} onOpenChange={setCreateOpen} />
      ) : null}

      <ConfirmModal
        open={resolvingTicket !== null}
        onOpenChange={(open) => {
          if (!open) setResolvingTicket(null);
        }}
        title="Resolve ticket"
        description={`Mark "${resolvingTicket?.subject ?? "this ticket"}" as resolved?`}
        confirmLabel={isResolving ? "Resolving..." : "Mark resolved"}
        variant="default"
        isPending={isResolving}
        onConfirm={handleConfirmResolve}
      />

      <ConfirmModal
        open={deletingTicket !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingTicket(null);
        }}
        title="Delete ticket"
        description={`Are you sure you want to delete "${deletingTicket?.subject ?? "this ticket"}"?`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </PageShell>
  );
}
