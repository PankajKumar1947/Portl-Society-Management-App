import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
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

export default function PollDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Poll Details"
        description="Review poll options, live voting breakdown, and audience details."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <PollDetailContent params={params} />
      </Suspense>
    </div>
  );
}
