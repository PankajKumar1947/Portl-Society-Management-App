"use client";

import { HeartIcon, MessageSquareIcon } from "lucide-react";
import { toast } from "sonner";
import { useToggleSocialsLike } from "@repo/operations";
import type { SocialsPost } from "@repo/schema";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PostCard({
  post,
  onOpenDetail,
}: {
  post: SocialsPost;
  onOpenDetail: (post: SocialsPost) => void;
}) {
  const { mutate: toggleLike, isPending: isLiking } = useToggleSocialsLike();

  const handleToggleLike = () => {
    if (isLiking) return;
    toggleLike(post.id, {
      onError: () => {
        toast.error("Could not update like.");
      },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <div className="flex items-center gap-3">
          <Avatar>
            {post.authorAvatar ? (
              <AvatarImage src={post.authorAvatar} alt={post.authorName} />
            ) : null}
            <AvatarFallback>{getInitials(post.authorName)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                {post.authorName}
              </span>
              <Badge variant="outline">{post.authorRoleLabel}</Badge>
            </div>
            <span className="text-xs text-muted-foreground">{post.time}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => onOpenDetail(post)}
            className="w-full text-left text-sm whitespace-pre-line text-foreground"
          >
            {post.content}
          </button>

          {post.images && post.images.length > 0 ? (
            <div
              className={cn(
                "grid gap-2",
                post.images.length > 1 ? "grid-cols-2" : "grid-cols-1",
              )}
            >
              {post.images.map((src, idx) => (
                <img
                  key={`${post.id}-img-${idx}`}
                  src={src}
                  alt={`Post attachment ${idx + 1}`}
                  className="max-h-72 w-full rounded-lg border border-border object-cover"
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isLiking}
            onClick={handleToggleLike}
            className={cn(post.hasLiked && "text-destructive")}
          >
            <HeartIcon
              className={cn("size-4", post.hasLiked && "fill-current")}
            />
            <span>{post.likes}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onOpenDetail(post)}
          >
            <MessageSquareIcon className="size-4" />
            <span>{post.commentsCount}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
