import { Suspense } from "react";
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
    <Suspense
      fallback={
        <div className="p-4 lg:p-6">
          <PageLoadingSkeleton />
        </div>
      }
    >
      <ComplaintDetailContent params={params} />
    </Suspense>
  );
}
