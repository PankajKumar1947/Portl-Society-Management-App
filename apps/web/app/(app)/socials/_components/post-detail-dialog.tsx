"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { HeartIcon, MessageSquareIcon, SendIcon } from "lucide-react";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useAddSocialsComment,
  useGetSocialsPostDetail,
  useToggleSocialsLike,
} from "@repo/operations";
import {
  createCommentSchema,
  type CreateCommentInput,
  type SocialsPost,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput } from "@/components/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PostDetailDialog({
  post,
  open,
  onOpenChange,
}: {
  post: SocialsPost | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const postId = post?.id ?? "";
  const { data: detail } = useGetSocialsPostDetail(postId, {
    enabled: open && Boolean(postId),
  });
  const { mutate: toggleLike, isPending: isLiking } = useToggleSocialsLike();
  const { mutate: addComment, isPending: isCommenting } =
    useAddSocialsComment();

  const activePost = detail ?? post;

  const methods = useForm<CreateCommentInput>({
    resolver: zodResolver(createCommentSchema) as Resolver<CreateCommentInput>,
    defaultValues: { content: "" },
  });

  useEffect(() => {
    if (open) {
      methods.reset({ content: "" });
    }
  }, [open, postId, methods]);

  const handleToggleLike = () => {
    if (!activePost || isLiking) return;
    toggleLike(activePost.id, {
      onError: () => {
        toast.error("Could not update like.");
      },
    });
  };

  const onSubmitComment = (data: CreateCommentInput) => {
    if (!activePost) return;
    addComment(
      {
        id: activePost.id,
        data: { content: data.content.trim() },
      },
      {
        onSuccess: () => {
          methods.reset({ content: "" });
          toast.success("Comment added.");
        },
      },
    );
  };

  return (
    <BaseModal
      open={open && activePost !== null}
      onOpenChange={onOpenChange}
      size="lg"
      title={activePost ? `${activePost.authorName}'s Post` : "Post Details"}
      description={activePost ? `${activePost.authorRoleLabel} · ${activePost.time}` : undefined}
    >
      {activePost ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Avatar>
                {activePost.authorAvatar ? (
                  <AvatarImage
                    src={activePost.authorAvatar}
                    alt={activePost.authorName}
                  />
                ) : null}
                <AvatarFallback>
                  {getInitials(activePost.authorName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  {activePost.authorName}
                </span>
                <Badge variant="outline">{activePost.authorRoleLabel}</Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isLiking}
                onClick={handleToggleLike}
                className={cn(activePost.hasLiked && "text-destructive")}
              >
                <HeartIcon
                  className={cn(
                    "size-4",
                    activePost.hasLiked && "fill-current",
                  )}
                />
                <span>{activePost.likes}</span>
              </Button>
              <Badge variant="secondary">
                <MessageSquareIcon className="mr-1 size-3.5" />
                {activePost.commentsCount}
              </Badge>
            </div>
          </div>

          <p className="text-sm whitespace-pre-line text-foreground">
            {activePost.content}
          </p>

          {activePost.images && activePost.images.length > 0 ? (
            <div
              className={cn(
                "grid gap-2",
                activePost.images.length > 1 ? "grid-cols-2" : "grid-cols-1",
              )}
            >
              {activePost.images.map((src, idx) => (
                <img
                  key={`${activePost.id}-detail-img-${idx}`}
                  src={src}
                  alt={`Post attachment ${idx + 1}`}
                  className="max-h-72 w-full rounded-lg border border-border object-cover"
                />
              ))}
            </div>
          ) : null}

          <div className="space-y-3 border-t border-border pt-4">
            <FormProvider {...methods}>
              <form
                onSubmit={methods.handleSubmit(onSubmitComment)}
                className="flex items-end gap-2"
              >
                <div className="flex-1">
                  <FormInput
                    name="content"
                    label="Add a comment"
                    placeholder="Write a reply..."
                  />
                </div>
                <Button type="submit" size="sm" disabled={isCommenting}>
                  <SendIcon className="size-4" />
                  <span>{isCommenting ? "Sending..." : "Send"}</span>
                </Button>
              </form>
            </FormProvider>

            <h4 className="text-sm font-semibold text-foreground">
              Comments ({activePost.comments.length})
            </h4>

            {activePost.comments.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No comments yet. Be the first to reply.
              </p>
            ) : (
              <div className="flex max-h-64 flex-col gap-3 overflow-y-auto pr-1">
                {activePost.comments
                  .slice()
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt).getTime() -
                      new Date(a.createdAt).getTime(),
                  )
                  .map((comment) => (
                    <div
                      key={comment.id}
                      className="flex items-start gap-2.5 rounded-lg bg-muted/40 p-3"
                    >
                      <Avatar size="sm">
                        {comment.authorAvatar ? (
                          <AvatarImage
                            src={comment.authorAvatar}
                            alt={comment.authorName}
                          />
                        ) : null}
                        <AvatarFallback>
                          {getInitials(comment.authorName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-foreground">
                              {comment.authorName}
                            </span>
                            <Badge variant="outline" className="text-[10px]">
                              {comment.authorRoleLabel}
                            </Badge>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {comment.time}
                          </span>
                        </div>
                        <p className="text-sm text-foreground">
                          {comment.content}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </BaseModal>
  );
}
