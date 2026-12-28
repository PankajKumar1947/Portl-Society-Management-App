"use client";

import * as React from "react";
import { PlusIcon, SearchIcon } from "lucide-react";
import { useGetSocialsFeed } from "@repo/operations";
import { AclResource, type SocialsPost } from "@repo/schema";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { CreatePostDialog } from "./create-post-dialog";
import { PostCard } from "./post-card";
import { PostDetailDialog } from "./post-detail-dialog";

const ROLE_FILTER_OPTIONS = [
  { label: "All roles", value: "ALL" },
  { label: "Residents", value: "RESIDENTS" },
  { label: "Admins", value: "ADMIN" },
  { label: "Guards", value: "GUARD" },
] as const;

const TIME_RANGE_OPTIONS = [
  { label: "All time", value: "ALL" },
  { label: "Today", value: "today" },
  { label: "This week", value: "week" },
  { label: "This month", value: "month" },
] as const;

export function SocialsFeed() {
  const { can } = useAppAccessControl();
  const [search, setSearch] = React.useState("");
  const [roleFilter, setRoleFilter] = React.useState("ALL");
  const [timeRange, setTimeRange] = React.useState("ALL");
  const [createOpen, setCreateOpen] = React.useState(false);
  const [selectedPost, setSelectedPost] = React.useState<SocialsPost | null>(
    null,
  );

  const queryParams = React.useMemo(
    () => ({
      search: search.trim() || undefined,
      role: roleFilter !== "ALL" ? roleFilter : undefined,
      timeRange: timeRange !== "ALL" ? timeRange : undefined,
    }),
    [search, roleFilter, timeRange],
  );

  const { data: posts, isLoading, error, refetch } = useGetSocialsFeed(queryParams);
  const canCreate = can(AclResource.SOCIALS, "create");

  return (
    <PageShell
      title="Socials"
      description="Connect with neighbors, share community updates, and join discussions."
      action={
        canCreate ? (
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <PlusIcon className="size-4" />
            <span>New post</span>
          </Button>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <div className="relative w-full sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search posts..."
                className="pl-9"
              />
            </div>

            <Select
              value={roleFilter}
              onValueChange={(value) => {
                if (value) setRoleFilter(value);
              }}
            >
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                {ROLE_FILTER_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={timeRange}
              onValueChange={(value) => {
                if (value) setTimeRange(value);
              }}
            >
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Time range" />
              </SelectTrigger>
              <SelectContent>
                {TIME_RANGE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading && !posts ? (
          <PageLoadingSkeleton />
        ) : error ? (
          <StatusStateCard
            title="Unable to load community feed"
            description="We could not fetch the latest posts."
            actionLabel="Retry"
            onAction={() => {
              void refetch();
            }}
          />
        ) : !posts || posts.length === 0 ? (
          <StatusStateCard
            title="No posts yet"
            description={
              search.trim() || roleFilter !== "ALL" || timeRange !== "ALL"
                ? "No posts match your current filters."
                : "Start a conversation with your society."
            }
            actionLabel={canCreate ? "Create post" : undefined}
            onAction={canCreate ? () => setCreateOpen(true) : undefined}
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onOpenDetail={setSelectedPost}
              />
            ))}
          </div>
        )}

        {createOpen ? (
          <CreatePostDialog open={createOpen} onOpenChange={setCreateOpen} />
        ) : null}

        <PostDetailDialog
          post={selectedPost}
          open={selectedPost !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedPost(null);
          }}
        />
      </div>
    </PageShell>
  );
}
