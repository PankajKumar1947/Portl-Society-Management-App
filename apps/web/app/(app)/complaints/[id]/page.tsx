import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { ComplaintDetail } from "../_components/complaint-detail";

async function ComplaintDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ComplaintDetail complaintId={id} />;
}

export default function ComplaintDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Complaint Details"
        description="Review complaint details, status updates, and resolution timeline."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <ComplaintDetailContent params={params} />
      </Suspense>
    </div>
  );
}
