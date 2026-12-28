"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useClosePoll,
  useDeletePoll,
  useGetPolls,
  usePublishPoll,
} from "@repo/operations";
import { AclResource, type PollData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import { PollFormDialog } from "./poll-form-dialog";
import { getPollsColumns } from "./polls-columns";

export function PollsList() {
  const { can } = useAppAccessControl();
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingPoll, setEditingPoll] = React.useState<PollData | null>(null);
  const [publishingPoll, setPublishingPoll] = React.useState<PollData | null>(
    null,
  );
  const [closingPoll, setClosingPoll] = React.useState<PollData | null>(null);
  const [deletingPoll, setDeletingPoll] = React.useState<PollData | null>(null);

  const { data: polls, isLoading, error, refetch } = useGetPolls();

  const { mutate: publishPoll, isPending: isPublishing } = usePublishPoll(
    publishingPoll?.pollId ?? "",
  );
  const { mutate: closePoll, isPending: isClosing } = useClosePoll(
    closingPoll?.pollId ?? "",
  );
  const { mutate: deletePoll, isPending: isDeleting } = useDeletePoll(
    deletingPoll?.pollId ?? "",
  );

  const canCreate = can(AclResource.POLLS, "create");
  const canUpdate = can(AclResource.POLLS, "update");
  const canDelete = can(AclResource.POLLS, "delete");

  const handleOpenCreate = () => {
    setEditingPoll(null);
    setFormOpen(true);
  };

  const handleOpenEdit = React.useCallback((poll: PollData) => {
    setEditingPoll(poll);
    setFormOpen(true);
  }, []);

  const columns = React.useMemo(
    () =>
      getPollsColumns({
        canUpdate,
        canDelete,
        onEdit: handleOpenEdit,
        onPublish: setPublishingPoll,
        onClose: setClosingPoll,
        onDelete: setDeletingPoll,
      }),
    [canUpdate, canDelete, handleOpenEdit],
  );

  const { table } = useDataTable({
    data: polls,
    columns,
    getRowId: (row) => row.pollId,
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

  const handleConfirmPublish = () => {
    if (!publishingPoll) return;
    publishPoll(undefined, {
      onSuccess: () => {
        toast.success(`"${publishingPoll.question}" published.`);
        setPublishingPoll(null);
      },
    });
  };

  const handleConfirmClose = () => {
    if (!closingPoll) return;
    closePoll(undefined, {
      onSuccess: () => {
        toast.success(`"${closingPoll.question}" closed.`);
        setClosingPoll(null);
      },
    });
  };

  const handleConfirmDelete = () => {
    if (!deletingPoll) return;
    deletePoll(undefined, {
      onSuccess: () => {
        toast.success(`"${deletingPoll.question}" deleted.`);
        setDeletingPoll(null);
      },
    });
  };

  return (
    <PageShell
      title="Polls"
      description="Create society polls, collect votes from residents and guards, and review results."
      action={
        canCreate ? (
          <Button type="button" onClick={handleOpenCreate}>
            <PlusIcon className="size-4" />
            <span>Create poll</span>
          </Button>
        ) : undefined
      }
    >
      <DataTable table={table} aria-label="Society polls">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search polls..."
        />
      </DataTable>

      {formOpen ? (
        <PollFormDialog
          open={formOpen}
          onOpenChange={(open) => {
            setFormOpen(open);
            if (!open) setEditingPoll(null);
          }}
          poll={editingPoll}
        />
      ) : null}

      <ConfirmModal
        open={publishingPoll !== null}
        onOpenChange={(open) => {
          if (!open) setPublishingPoll(null);
        }}
        title="Publish poll"
        description={`Publish "${publishingPoll?.question ?? "this poll"}" so selected recipients can vote?`}
        confirmLabel={isPublishing ? "Publishing..." : "Publish"}
        variant="default"
        isPending={isPublishing}
        onConfirm={handleConfirmPublish}
      />

      <ConfirmModal
        open={closingPoll !== null}
        onOpenChange={(open) => {
          if (!open) setClosingPoll(null);
        }}
        title="Close poll"
        description={`Close "${closingPoll?.question ?? "this poll"}"? No further votes will be accepted.`}
        confirmLabel={isClosing ? "Closing..." : "Close poll"}
        variant="default"
        isPending={isClosing}
        onConfirm={handleConfirmClose}
      />

      <ConfirmModal
        open={deletingPoll !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingPoll(null);
        }}
        title="Delete poll"
        description={`Are you sure you want to delete "${deletingPoll?.question ?? "this poll"}"?`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </PageShell>
  );
}
