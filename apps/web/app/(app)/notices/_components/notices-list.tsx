"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteNotice,
  useGetNotices,
  useGetTowers,
  usePublishNotice,
} from "@repo/operations";
import { AclResource, type NoticeData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import { NoticeDetailDialog } from "./notice-detail-dialog";
import { NoticeFormDialog } from "./notice-form-dialog";
import { getNoticesColumns } from "./notices-columns";

export function NoticesList() {
  const { can } = useAppAccessControl();
  const [formOpen, setFormOpen] = React.useState(false);
  const [viewingNotice, setViewingNotice] = React.useState<NoticeData | null>(
    null,
  );
  const [editingNotice, setEditingNotice] = React.useState<NoticeData | null>(
    null,
  );
  const [publishingNotice, setPublishingNotice] =
    React.useState<NoticeData | null>(null);
  const [deletingNotice, setDeletingNotice] = React.useState<NoticeData | null>(
    null,
  );

  const canViewTowers = can(AclResource.TOWERS, "view");
  const { data: notices, isLoading, error, refetch } = useGetNotices();
  const { data: towers } = useGetTowers({ enabled: canViewTowers });

  const { mutate: publishNotice, isPending: isPublishing } = usePublishNotice(
    publishingNotice?.noticeId ?? "",
  );
  const { mutate: deleteNotice, isPending: isDeleting } = useDeleteNotice(
    deletingNotice?.noticeId ?? "",
  );

  const canCreate = can(AclResource.NOTICES, "create");
  const canUpdate = can(AclResource.NOTICES, "update");
  const canDelete = can(AclResource.NOTICES, "delete");

  const towerNameMap = React.useMemo(
    () =>
      new Map(
        (towers ?? []).map((tower) => [tower.towerId, tower.towerName]),
      ),
    [towers],
  );

  const handleOpenCreate = () => {
    setEditingNotice(null);
    setFormOpen(true);
  };

  const handleOpenEdit = React.useCallback((notice: NoticeData) => {
    setEditingNotice(notice);
    setFormOpen(true);
  }, []);

  const columns = React.useMemo(
    () =>
      getNoticesColumns({
        towerNameMap,
        canUpdate,
        canDelete,
        onView: setViewingNotice,
        onEdit: handleOpenEdit,
        onPublish: setPublishingNotice,
        onDelete: setDeletingNotice,
      }),
    [towerNameMap, canUpdate, canDelete, handleOpenEdit],
  );

  const { table } = useDataTable({
    data: notices,
    columns,
    getRowId: (row) => row.noticeId,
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
    if (!publishingNotice) return;
    publishNotice(undefined, {
      onSuccess: () => {
        toast.success(`"${publishingNotice.title}" published.`);
        setPublishingNotice(null);
      },
    });
  };

  const handleConfirmDelete = () => {
    if (!deletingNotice) return;
    deleteNotice(undefined, {
      onSuccess: () => {
        toast.success(`"${deletingNotice.title}" deleted.`);
        setDeletingNotice(null);
      },
    });
  };

  return (
    <PageShell
      title="Notices"
      description="Create, publish, and manage society announcements for residents and guards."
      action={
        canCreate ? (
          <Button type="button" onClick={handleOpenCreate}>
            <PlusIcon className="size-4" />
            <span>Create notice</span>
          </Button>
        ) : undefined
      }
    >
      <DataTable table={table} aria-label="Society notices">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search notices..."
        />
      </DataTable>

      <NoticeDetailDialog
        notice={viewingNotice}
        open={viewingNotice !== null}
        onOpenChange={(open) => {
          if (!open) setViewingNotice(null);
        }}
        towerNameMap={towerNameMap}
        canUpdate={canUpdate}
        onEdit={handleOpenEdit}
        onPublish={setPublishingNotice}
      />

      <NoticeFormDialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingNotice(null);
        }}
        notice={editingNotice}
      />

      <ConfirmModal
        open={publishingNotice !== null}
        onOpenChange={(open) => {
          if (!open) setPublishingNotice(null);
        }}
        title="Publish notice"
        description={`Publish "${publishingNotice?.title ?? "this notice"}" to its selected recipients now?`}
        confirmLabel={isPublishing ? "Publishing..." : "Publish"}
        variant="default"
        isPending={isPublishing}
        onConfirm={handleConfirmPublish}
      />

      <ConfirmModal
        open={deletingNotice !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingNotice(null);
        }}
        title="Delete notice"
        description={`Are you sure you want to delete "${deletingNotice?.title ?? "this notice"}"?`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </PageShell>
  );
}
