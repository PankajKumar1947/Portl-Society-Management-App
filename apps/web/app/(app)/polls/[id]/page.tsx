import type { Metadata } from "next";
import { Suspense } from "react";
import { PageLoadingSkeleton } from "@/components/status-state";
import { PollDetail } from "../_components/poll-detail";

async function PollDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PollDetail pollId={id} />;
}

export const metadata: Metadata = {
  title: "Poll Details · portl",
  description: "Review poll options, results, and voting activity.",
};

export default function PollDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-4 lg:p-6">
          <PageLoadingSkeleton />
        </div>
      }
    >
      <PollDetailContent params={params} />
    </Suspense>
  );
}
