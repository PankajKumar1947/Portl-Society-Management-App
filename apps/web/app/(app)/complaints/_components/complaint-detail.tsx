"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  ClockIcon,
  PlayIcon,
  PlusIcon,
  ShieldAlertIcon,
  Trash2Icon,
  XCircleIcon,
} from "lucide-react";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useAddComplaintTimelineEntry,
  useDeleteComplaint,
  useGetComplaintDetail,
  useUpdateComplaint,
} from "@repo/operations";
import {
  AclResource,
  addTimelineEntrySchema,
  type AddTimelineEntryBody,
  type ComplaintStatus,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { ConfirmModal } from "@/components/confirm-modal";
import { FormInput, FormTextarea } from "@/components/form";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { formatDate } from "@/lib/format";
import {
  COMPLAINT_CATEGORY_LABELS,
  COMPLAINT_PRIORITY_LABELS,
  COMPLAINT_STATUS_LABELS,
  getComplaintPriorityBadgeVariant,
  getComplaintStatusBadgeVariant,
} from "./complaints-columns";

export function ComplaintDetail({ complaintId }: { complaintId: string }) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: complaint,
    isLoading,
    error,
    refetch,
  } = useGetComplaintDetail(complaintId, { enabled: Boolean(complaintId) });

  const { mutate: updateComplaint, isPending: isUpdating } =
    useUpdateComplaint(complaintId);
  const { mutate: addTimelineEntry, isPending: isAddingTimeline } =
    useAddComplaintTimelineEntry(complaintId);
  const { mutate: deleteComplaint, isPending: isDeleting } =
    useDeleteComplaint(complaintId);

  const [timelineOpen, setTimelineOpen] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<ComplaintStatus | null>(
    null,
  );
  const [deleteOpen, setDeleteOpen] = useState(false);

  const timelineForm = useForm<AddTimelineEntryBody>({
    resolver: zodResolver(
      addTimelineEntrySchema,
    ) as Resolver<AddTimelineEntryBody>,
    defaultValues: {
      title: "",
      description: "",
    },
  });

  if (isLoading && !complaint) {
    return <PageLoadingSkeleton />;
  }

  if (error || !complaint) {
    return (
      <StatusStateCard
        title="Unable to load complaint"
        description="We could not fetch the details for this complaint."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.COMPLAINTS, "update");
  const canDelete = can(AclResource.COMPLAINTS, "delete");
  const isOpenOrInProgress =
    complaint.status === "PENDING" || complaint.status === "IN_PROGRESS";

  const reportedByName = complaint.reportedByUser
    ? `${complaint.reportedByUser.firstName ?? ""} ${complaint.reportedByUser.lastName ?? ""}`.trim() ||
      complaint.reportedByUser.email
    : complaint.reportedBy;

  const assignedToName = complaint.assignedToUser
    ? `${complaint.assignedToUser.firstName ?? ""} ${complaint.assignedToUser.lastName ?? ""}`.trim() ||
      complaint.assignedToUser.email
    : complaint.assignedTo;

  const handleStartProgress = () => {
    updateComplaint(
      { status: "IN_PROGRESS" },
      {
        onSuccess: () => {
          toast.success("Complaint marked as In Progress.");
        },
      },
    );
  };

  const handleConfirmStatusChange = () => {
    if (!pendingStatus) return;
    updateComplaint(
      { status: pendingStatus },
      {
        onSuccess: () => {
          toast.success(
            `Complaint marked as ${COMPLAINT_STATUS_LABELS[pendingStatus]}.`,
          );
          setPendingStatus(null);
        },
      },
    );
  };

  const handleAddTimeline = (data: AddTimelineEntryBody) => {
    addTimelineEntry(
      {
        title: data.title.trim(),
        description: data.description.trim(),
      },
      {
        onSuccess: () => {
          timelineForm.reset({ title: "", description: "" });
          toast.success("Timeline update added.");
          setTimelineOpen(false);
        },
      },
    );
  };

  const handleConfirmDelete = () => {
    deleteComplaint(undefined, {
      onSuccess: () => {
        toast.success(`"${complaint.subject}" deleted.`);
        setDeleteOpen(false);
        router.replace("/complaints");
      },
    });
  };

  const headerActions = (
    <div className="flex flex-wrap items-center gap-2">
      {canUpdate && complaint.status === "PENDING" ? (
        <Button
          type="button"
          variant="outline"
          disabled={isUpdating}
          onClick={handleStartProgress}
        >
          <PlayIcon className="size-4" />
          <span>Start progress</span>
        </Button>
      ) : null}
      {canUpdate && isOpenOrInProgress ? (
        <>
          <Button
            type="button"
            onClick={() => setPendingStatus("RESOLVED")}
          >
            <CheckCircle2Icon className="size-4" />
            <span>Mark resolved</span>
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={() => setPendingStatus("REJECTED")}
          >
            <XCircleIcon className="size-4" />
            <span>Reject</span>
          </Button>
        </>
      ) : null}
      {canDelete ? (
        <Button
          type="button"
          variant="danger"
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2Icon className="size-4" />
          <span>Delete</span>
        </Button>
      ) : null}
    </div>
  );

  return (
    <PageShell
      title="Complaint Details"
      description="Review complaint details, status updates, and resolution timeline."
      action={headerActions}
      variant="plain"
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <ShieldAlertIcon className="size-6" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle>{complaint.subject}</CardTitle>
                  <Badge variant={getComplaintStatusBadgeVariant(complaint.status)}>
                    {COMPLAINT_STATUS_LABELS[complaint.status]}
                  </Badge>
                  <Badge
                    variant={getComplaintPriorityBadgeVariant(complaint.priority)}
                  >
                    {COMPLAINT_PRIORITY_LABELS[complaint.priority]}
                  </Badge>
                  <Badge variant="outline">
                    {COMPLAINT_CATEGORY_LABELS[complaint.category]}
                  </Badge>
                </div>
                <p className="text-sm whitespace-pre-line text-muted-foreground">
                  {complaint.description}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <InfoGrid columns={3}>
              <InfoField
                variant="stacked"
                label="Category"
                value={COMPLAINT_CATEGORY_LABELS[complaint.category]}
              />
              <InfoField
                variant="stacked"
                label="Priority"
                value={COMPLAINT_PRIORITY_LABELS[complaint.priority]}
              />
              <InfoField
                variant="stacked"
                label="Reported by"
                value={reportedByName}
              />
              <InfoField
                variant="stacked"
                label="Assigned to"
                value={assignedToName}
                emptyFallback="Unassigned"
              />
              {complaint.unitNumber ? (
                <InfoField
                  variant="stacked"
                  label="Unit / Flat"
                  value={complaint.unitNumber}
                />
              ) : null}
              <InfoField
                variant="stacked"
                label="Created on"
                value={
                  complaint.createdAt
                    ? formatDate(complaint.createdAt, { month: "short" })
                    : undefined
                }
                emptyFallback="—"
              />
              <InfoField
                variant="stacked"
                label="Last updated"
                value={
                  complaint.updatedAt
                    ? formatDate(complaint.updatedAt, { month: "short" })
                    : undefined
                }
                emptyFallback="—"
              />
            </InfoGrid>
          </CardContent>
        </Card>

        <InfoSection
          icon={<ClockIcon />}
          title={`Timeline (${complaint.timeline.length})`}
          description="Activity log and resolution updates for this complaint."
          actions={
            canUpdate ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setTimelineOpen(true)}
              >
                <PlusIcon className="size-4" />
                <span>Add update</span>
              </Button>
            ) : null
          }
        >
          {complaint.timeline.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No timeline entries recorded yet.
            </p>
          ) : (
            <div className="flex max-h-96 flex-col gap-3 overflow-y-auto pr-1">
              {complaint.timeline
                .slice()
                .reverse()
                .map((entry, idx) => (
                  <div
                    key={`${entry.title}-${entry.createdAt ?? idx}`}
                    className="rounded-lg border border-border bg-background p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {entry.title}
                      </span>
                      <Badge variant="outline">{entry.status}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.description}
                    </p>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {entry.updatedBy}
                      {entry.createdAt
                        ? ` · ${formatDate(entry.createdAt, { month: "short" })}`
                        : ""}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </InfoSection>

        <BaseModal
          open={timelineOpen}
          onOpenChange={(open) => {
            setTimelineOpen(open);
            if (!open) {
              timelineForm.reset({ title: "", description: "" });
            }
          }}
          size="md"
          title="Add Timeline Update"
          description="Post a progress note for this complaint."
          footer={
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => setTimelineOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                form="add-complaint-timeline-form"
                disabled={isAddingTimeline}
              >
                {isAddingTimeline ? "Posting..." : "Add update"}
              </Button>
            </>
          }
        >
          <FormProvider {...timelineForm}>
            <form
              id="add-complaint-timeline-form"
              onSubmit={timelineForm.handleSubmit(handleAddTimeline)}
              className="space-y-4"
            >
              <FormInput
                name="title"
                label="Update title"
                placeholder="e.g. Security team notified"
                required
              />
              <FormTextarea
                name="description"
                label="Details"
                placeholder="Add action or resolution notes..."
                rows={3}
                required
              />
            </form>
          </FormProvider>
        </BaseModal>

        <ConfirmModal
          open={pendingStatus !== null}
          onOpenChange={(open) => {
            if (!open) setPendingStatus(null);
          }}
          title={
            pendingStatus === "REJECTED"
              ? "Reject complaint"
              : "Resolve complaint"
          }
          description={
            pendingStatus === "REJECTED"
              ? `Reject "${complaint.subject}"?`
              : `Mark "${complaint.subject}" as resolved?`
          }
          confirmLabel={
            isUpdating
              ? "Updating..."
              : pendingStatus === "REJECTED"
                ? "Reject"
                : "Mark resolved"
          }
          variant={pendingStatus === "REJECTED" ? "destructive" : "default"}
          isPending={isUpdating}
          onConfirm={handleConfirmStatusChange}
        />

        <ConfirmModal
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          title="Delete complaint"
          description={`Are you sure you want to delete "${complaint.subject}"?`}
          confirmLabel={isDeleting ? "Deleting..." : "Delete"}
          isPending={isDeleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </PageShell>
  );
}
