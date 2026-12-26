"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  ClockIcon,
  LifeBuoyIcon,
  PlusIcon,
  Settings2Icon,
  Trash2Icon,
} from "lucide-react";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useAddHelpdeskTicketTimelineEntry,
  useDeleteHelpdeskTicket,
  useGetHelpdeskTicketDetail,
  useResolveHelpdeskTicket,
  useUpdateHelpdeskTicket,
} from "@repo/operations";
import {
  AclResource,
  addHelpdeskTimelineEntrySchema,
  CATEGORY_OPTIONS,
  TICKET_CATEGORY_LABEL,
  TICKET_STATUSES,
  TICKET_STATUS_LABEL,
  updateHelpdeskTicketSchema,
  type AddHelpdeskTimelineEntryBody,
  type TicketStatus,
  type UpdateHelpdeskTicketBody,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { ConfirmModal } from "@/components/confirm-modal";
import { FormInput, FormSelect, FormTextarea } from "@/components/form";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { formatDate } from "@/lib/format";

const STATUS_OPTIONS = TICKET_STATUSES.map((status) => ({
  label: TICKET_STATUS_LABEL[status],
  value: status,
}));

function getStatusBadgeVariant(
  status: TicketStatus,
): "default" | "secondary" | "outline" | "destructive" {
  if (status === "RESOLVED") return "default";
  if (status === "IN_PROGRESS") return "secondary";
  if (status === "REJECTED") return "destructive";
  return "outline";
}

export function HelpdeskDetail({ ticketId }: { ticketId: string }) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: ticket,
    isLoading,
    error,
    refetch,
  } = useGetHelpdeskTicketDetail(ticketId, { enabled: Boolean(ticketId) });

  const { mutate: updateTicket, isPending: isUpdating } =
    useUpdateHelpdeskTicket(ticketId);
  const { mutate: addTimelineEntry, isPending: isAddingTimeline } =
    useAddHelpdeskTicketTimelineEntry(ticketId);
  const { mutate: resolveTicket, isPending: isResolving } =
    useResolveHelpdeskTicket(ticketId);
  const { mutate: deleteTicket, isPending: isDeleting } =
    useDeleteHelpdeskTicket(ticketId);

  const [timelineOpen, setTimelineOpen] = useState(false);
  const [resolveOpen, setResolveOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const updateForm = useForm<UpdateHelpdeskTicketBody>({
    resolver: zodResolver(
      updateHelpdeskTicketSchema,
    ) as Resolver<UpdateHelpdeskTicketBody>,
    defaultValues: {
      status: "OPEN",
      category: "MAINTENANCE",
      assignedTo: "",
    },
  });

  const timelineForm = useForm<AddHelpdeskTimelineEntryBody>({
    resolver: zodResolver(
      addHelpdeskTimelineEntrySchema,
    ) as Resolver<AddHelpdeskTimelineEntryBody>,
    defaultValues: {
      title: "",
      description: "",
    },
  });

  useEffect(() => {
    if (ticket) {
      updateForm.reset({
        status: ticket.status,
        category: ticket.category,
        assignedTo: ticket.assignedTo ?? "",
      });
    }
  }, [ticket, updateForm]);

  if (isLoading && !ticket) {
    return <PageLoadingSkeleton />;
  }

  if (error || !ticket) {
    return (
      <StatusStateCard
        title="Unable to load ticket"
        description="We could not fetch the details for this helpdesk ticket."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.HELPDESK_TICKETS, "update");
  const canDelete = can(AclResource.HELPDESK_TICKETS, "delete");
  const canResolve =
    canUpdate && ticket.status !== "RESOLVED" && ticket.status !== "REJECTED";

  const handleUpdateTicket = (data: UpdateHelpdeskTicketBody) => {
    updateTicket(
      {
        status: data.status,
        category: data.category,
        assignedTo: data.assignedTo?.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Ticket updated.");
        },
      },
    );
  };

  const handleAddTimeline = (data: AddHelpdeskTimelineEntryBody) => {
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

  const handleConfirmResolve = () => {
    resolveTicket(undefined, {
      onSuccess: () => {
        toast.success(`"${ticket.subject}" marked as resolved.`);
        setResolveOpen(false);
      },
    });
  };

  const handleConfirmDelete = () => {
    deleteTicket(undefined, {
      onSuccess: () => {
        toast.success(`"${ticket.subject}" deleted.`);
        setDeleteOpen(false);
        router.replace("/helpdesk");
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <LifeBuoyIcon className="size-6" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle>{ticket.subject}</CardTitle>
                <Badge variant={getStatusBadgeVariant(ticket.status)}>
                  {TICKET_STATUS_LABEL[ticket.status]}
                </Badge>
                <Badge variant="outline">
                  {TICKET_CATEGORY_LABEL[ticket.category]}
                </Badge>
              </div>
              <p className="text-sm whitespace-pre-line text-muted-foreground">
                {ticket.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canResolve ? (
              <Button
                type="button"
                size="sm"
                onClick={() => setResolveOpen(true)}
              >
                <CheckCircle2Icon className="size-4" />
                <span>Mark resolved</span>
              </Button>
            ) : null}
            {canDelete ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2Icon className="size-4 text-destructive" />
                <span>Delete</span>
              </Button>
            ) : null}
          </div>
        </CardHeader>

        <CardContent>
          <InfoGrid columns={3}>
            <InfoField
              variant="stacked"
              label="Category"
              value={TICKET_CATEGORY_LABEL[ticket.category]}
            />
            <InfoField
              variant="stacked"
              label="Reported by"
              value={ticket.reportedBy}
            />
            <InfoField
              variant="stacked"
              label="Assigned to"
              value={ticket.assignedTo}
              emptyFallback="Unassigned"
            />
            <InfoField
              variant="stacked"
              label="Created on"
              value={
                ticket.createdAt
                  ? formatDate(ticket.createdAt, { month: "short" })
                  : undefined
              }
              emptyFallback="—"
            />
            <InfoField
              variant="stacked"
              label="Last updated"
              value={
                ticket.updatedAt
                  ? formatDate(ticket.updatedAt, { month: "short" })
                  : undefined
              }
              emptyFallback="—"
            />
          </InfoGrid>
        </CardContent>
      </Card>

      <InfoGrid columns={canUpdate ? 2 : 1}>
        <InfoSection
          icon={<ClockIcon />}
          title={`Timeline (${ticket.timeline.length})`}
          description="Activity log and progress updates for this ticket."
          actions={
            canUpdate ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setTimelineOpen(true)}
              >
                <PlusIcon className="size-4" />
                <span>Add update</span>
              </Button>
            ) : null
          }
        >
          {ticket.timeline.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No timeline entries recorded yet.
            </p>
          ) : (
            <div className="flex max-h-96 flex-col gap-3 overflow-y-auto pr-1">
              {ticket.timeline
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

        {canUpdate ? (
          <InfoSection
            icon={<Settings2Icon />}
            title="Manage Ticket"
            description="Update status, category, or assignee."
          >
            <FormProvider {...updateForm}>
              <form
                onSubmit={updateForm.handleSubmit(handleUpdateTicket)}
                className="space-y-4"
              >
                <FormSelect
                  name="status"
                  label="Status"
                  options={STATUS_OPTIONS}
                />
                <FormSelect
                  name="category"
                  label="Category"
                  options={CATEGORY_OPTIONS}
                />
                <FormInput
                  name="assignedTo"
                  label="Assigned to"
                  placeholder="Staff member name or ID"
                />
                <div className="flex justify-end">
                  <Button type="submit" size="sm" disabled={isUpdating}>
                    {isUpdating ? "Saving..." : "Save changes"}
                  </Button>
                </div>
              </form>
            </FormProvider>
          </InfoSection>
        ) : null}
      </InfoGrid>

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
        description="Post a progress note for this helpdesk ticket."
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
              form="add-timeline-entry-form"
              disabled={isAddingTimeline}
            >
              {isAddingTimeline ? "Posting..." : "Add update"}
            </Button>
          </>
        }
      >
        <FormProvider {...timelineForm}>
          <form
            id="add-timeline-entry-form"
            onSubmit={timelineForm.handleSubmit(handleAddTimeline)}
            className="space-y-4"
          >
            <FormInput
              name="title"
              label="Update title"
              placeholder="e.g. Technician assigned"
              required
            />
            <FormTextarea
              name="description"
              label="Details"
              placeholder="Add progress notes for the resident..."
              rows={3}
              required
            />
          </form>
        </FormProvider>
      </BaseModal>

      <ConfirmModal
        open={resolveOpen}
        onOpenChange={setResolveOpen}
        title="Resolve ticket"
        description={`Mark "${ticket.subject}" as resolved?`}
        confirmLabel={isResolving ? "Resolving..." : "Mark resolved"}
        variant="default"
        isPending={isResolving}
        onConfirm={handleConfirmResolve}
      />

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
        description="Post a progress note for this helpdesk ticket."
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
              form="add-timeline-entry-form"
              disabled={isAddingTimeline}
            >
              {isAddingTimeline ? "Posting..." : "Add update"}
            </Button>
          </>
        }
      >
        <FormProvider {...timelineForm}>
          <form
            id="add-timeline-entry-form"
            onSubmit={timelineForm.handleSubmit(handleAddTimeline)}
            className="space-y-4"
          >
            <FormInput
              name="title"
              label="Update title"
              placeholder="e.g. Technician assigned"
              required
            />
            <FormTextarea
              name="description"
              label="Details"
              placeholder="Add progress notes for the resident..."
              rows={3}
              required
            />
          </form>
        </FormProvider>
      </BaseModal>

      <ConfirmModal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete ticket"
        description={`Are you sure you want to delete "${ticket.subject}"?`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
