import { Skeleton } from "@/components/ui/skeleton";

export function AuthLoading() {
  return (
    <div
      role="status"
      aria-label="Loading..."
      className="mx-auto flex w-full max-w-md flex-col gap-6 p-6"
    >
      <Skeleton className="mx-auto size-28 rounded-2xl" />
      <Skeleton className="mx-auto h-9 w-56" />
      <Skeleton className="mx-auto h-5 w-72 max-w-full" />
      <div className="flex flex-col gap-4 rounded-xl bg-card p-6 ring-1 ring-border">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}
