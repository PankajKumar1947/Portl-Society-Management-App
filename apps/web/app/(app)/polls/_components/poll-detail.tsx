"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  ListChecksIcon,
  LockIcon,
  PencilIcon,
  SendIcon,
  Trash2Icon,
  VoteIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  useCastVote,
  useClosePoll,
  useDeletePoll,
  useGetPollDetail,
  useGetPollResults,
  useGetTowers,
  usePublishPoll,
} from "@repo/operations";
import {
  AclResource,
  POLL_STATUS_OPTIONS,
  RECIPIENT_OPTIONS,
  type PollData,
} from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { PollFormDialog } from "./poll-form-dialog";

function getStatusBadgeVariant(
  status: PollData["status"],
): "default" | "secondary" | "outline" {
  if (status === "published") return "default";
  if (status === "draft") return "secondary";
  return "outline";
}

export function PollDetail({ pollId }: { pollId: string }) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: poll,
    isLoading,
    error,
    refetch,
  } = useGetPollDetail(pollId, { enabled: Boolean(pollId) });
  const { data: resultsResponse } = useGetPollResults(pollId, {
    enabled: Boolean(pollId) && poll?.status !== "draft",
  });
  const canViewTowers = can(AclResource.TOWERS, "view");
  const { data: towers } = useGetTowers({ enabled: canViewTowers });

  const { mutate: castVote, isPending: isVoting } = useCastVote(pollId);
  const { mutate: publishPoll, isPending: isPublishing } =
    usePublishPoll(pollId);
  const { mutate: closePoll, isPending: isClosing } = useClosePoll(pollId);
  const { mutate: deletePoll, isPending: isDeleting } = useDeletePoll(pollId);

  const [editOpen, setEditOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [closeOpen, setCloseOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const towerNameMap = useMemo(
    () =>
      new Map((towers ?? []).map((tower) => [tower.towerId, tower.towerName])),
    [towers],
  );

  if (isLoading && !poll) {
    return <PageLoadingSkeleton />;
  }

  if (error || !poll) {
    return (
      <StatusStateCard
        title="Unable to load poll"
        description="We could not fetch the details for this poll."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.POLLS, "update");
  const canDelete = can(AclResource.POLLS, "delete");
  const results = resultsResponse?.data;

  const statusLabel =
    POLL_STATUS_OPTIONS.find((opt) => opt.value === poll.status)?.label ??
    poll.status;
  const recipientLabels = poll.recipient.map(
    (item) =>
      RECIPIENT_OPTIONS.find((opt) => opt.value === item)?.label ?? item,
  );
  const targetTowersText =
    poll.towerIds && poll.towerIds.length > 0
      ? poll.towerIds.map((id) => towerNameMap.get(id) ?? id).join(", ")
      : "All towers";
  const publisherName = poll.publisher
    ? `${poll.publisher.firstName ?? ""} ${poll.publisher.lastName ?? ""}`.trim() ||
      poll.publisher.email
    : undefined;

  const optionItems = results?.options?.length
    ? results.options
    : (poll.options ?? []).map((opt) => ({
        optionId: opt.optionId,
        label: opt.label,
        votes: 0,
        percentage: 0,
      }));

  const handleVote = (optionId: string) => {
    if (poll.status !== "published" || isVoting) return;
    castVote(
      { optionId },
      {
        onSuccess: () => {
          toast.success("Vote recorded.");
        },
      },
    );
  };

  const handleConfirmPublish = () => {
    publishPoll(undefined, {
      onSuccess: () => {
        toast.success(`"${poll.question}" published.`);
        setPublishOpen(false);
      },
    });
  };

  const handleConfirmClose = () => {
    closePoll(undefined, {
      onSuccess: () => {
        toast.success(`"${poll.question}" closed.`);
        setCloseOpen(false);
      },
    });
  };

  const handleConfirmDelete = () => {
    deletePoll(undefined, {
      onSuccess: () => {
        toast.success(`"${poll.question}" deleted.`);
        setDeleteOpen(false);
        router.replace("/polls");
      },
    });
  };

  const headerActions = (
    <div className="flex flex-wrap items-center gap-2">
      {canUpdate && poll.status === "draft" ? (
        <Button type="button" onClick={() => setPublishOpen(true)}>
          <SendIcon className="size-4" />
          <span>Publish</span>
        </Button>
      ) : null}
      {canUpdate && poll.status === "published" ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => setCloseOpen(true)}
        >
          <LockIcon className="size-4" />
          <span>Close poll</span>
        </Button>
      ) : null}
      {canUpdate ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => setEditOpen(true)}
        >
          <PencilIcon className="size-4" />
          <span>Edit</span>
        </Button>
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
      title="Poll Details"
      description="Review poll options, live voting breakdown, and audience details."
      action={headerActions}
      variant="plain"
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <VoteIcon className="size-6" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle>{poll.question}</CardTitle>
                  <Badge variant={getStatusBadgeVariant(poll.status)}>
                    {statusLabel}
                  </Badge>
                  {recipientLabels.map((label) => (
                    <Badge key={label} variant="outline">
                      {label}
                    </Badge>
                  ))}
                </div>
                {poll.description ? (
                  <p className="text-sm text-muted-foreground">
                    {poll.description}
                  </p>
                ) : null}
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <InfoGrid columns={3}>
              <InfoField
                variant="stacked"
                label="Recipients"
                value={recipientLabels.join(", ")}
              />
              <InfoField
                variant="stacked"
                label="Target towers"
                value={targetTowersText}
              />
              <InfoField
                variant="stacked"
                label="Choice type"
                value={
                  poll.choiceType === "multi"
                    ? "Multiple choice"
                    : "Single choice"
                }
              />
              <InfoField
                variant="stacked"
                label="Expires"
                value={
                  poll.expiresAt
                    ? formatDate(poll.expiresAt, { month: "short" })
                    : undefined
                }
                emptyFallback="—"
              />
              <InfoField
                variant="stacked"
                label="Published on"
                value={
                  poll.publishedOn
                    ? formatDate(poll.publishedOn, { month: "short" })
                    : undefined
                }
                emptyFallback="Not published yet"
              />
              {poll.closedOn ? (
                <InfoField
                  variant="stacked"
                  label="Closed on"
                  value={formatDate(poll.closedOn, { month: "short" })}
                />
              ) : null}
              {publisherName ? (
                <InfoField
                  variant="stacked"
                  label="Created by"
                  value={publisherName}
                />
              ) : null}
            </InfoGrid>
          </CardContent>
        </Card>

        <InfoSection
          icon={<ListChecksIcon />}
          title={
            results
              ? `Options & Results (${results.totalVotes} vote${results.totalVotes === 1 ? "" : "s"})`
              : "Options"
          }
          description={
            poll.status === "published"
              ? "Select an option to cast your vote or review live totals."
              : "Poll choices and recorded vote counts."
          }
        >
          <div className="flex flex-col gap-2.5">
            {optionItems.map((option) => {
              const isVoted = results?.userVotedOptionId === option.optionId;
              const canVote = poll.status === "published";
              return (
                <button
                  key={option.optionId}
                  type="button"
                  disabled={!canVote || isVoting}
                  onClick={() => handleVote(option.optionId)}
                  className={cn(
                    "relative overflow-hidden rounded-lg border border-border bg-background px-3.5 py-3 text-left text-sm transition-colors",
                    canVote && "cursor-pointer hover:border-primary/50",
                    !canVote && "cursor-default",
                    isVoted && "border-primary bg-accent/40",
                  )}
                >
                  {results ? (
                    <div
                      className="absolute inset-y-0 left-0 bg-primary/10 transition-all"
                      style={{ width: `${option.percentage}%` }}
                    />
                  ) : null}
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      {isVoted ? (
                        <CheckCircle2Icon className="size-4 text-primary" />
                      ) : null}
                      <span>{option.label}</span>
                    </span>
                    {results ? (
                      <span className="text-xs font-medium text-muted-foreground">
                        {option.votes} vote{option.votes === 1 ? "" : "s"} (
                        {Math.round(option.percentage)}%)
                      </span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </InfoSection>

        {editOpen ? (
          <PollFormDialog
            open={editOpen}
            onOpenChange={setEditOpen}
            poll={poll}
          />
        ) : null}

        <ConfirmModal
          open={publishOpen}
          onOpenChange={setPublishOpen}
          title="Publish poll"
          description={`Publish "${poll.question}" so selected recipients can vote?`}
          confirmLabel={isPublishing ? "Publishing..." : "Publish"}
          variant="default"
          isPending={isPublishing}
          onConfirm={handleConfirmPublish}
        />

        <ConfirmModal
          open={closeOpen}
          onOpenChange={setCloseOpen}
          title="Close poll"
          description={`Close "${poll.question}"? No further votes will be accepted.`}
          confirmLabel={isClosing ? "Closing..." : "Close poll"}
          variant="default"
          isPending={isClosing}
          onConfirm={handleConfirmClose}
        />

        <ConfirmModal
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          title="Delete poll"
          description={`Are you sure you want to delete "${poll.question}"?`}
          confirmLabel={isDeleting ? "Deleting..." : "Delete"}
          isPending={isDeleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </PageShell>
  );
}
