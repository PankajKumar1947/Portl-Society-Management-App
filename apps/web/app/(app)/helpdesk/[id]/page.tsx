import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { HelpdeskDetail } from "../_components/helpdesk-detail";

async function HelpdeskDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <HelpdeskDetail ticketId={id} />;
}

export default function HelpdeskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Ticket Details"
        description="Review ticket information, status updates, and resolution timeline."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <HelpdeskDetailContent params={params} />
      </Suspense>
    </div>
  );
}
