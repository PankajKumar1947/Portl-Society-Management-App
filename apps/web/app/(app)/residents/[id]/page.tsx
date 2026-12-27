import { Suspense } from "react";
import { PageLoadingSkeleton } from "@/components/status-state";
import { ResidentDetail } from "../_components/resident-detail";

async function ResidentDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ResidentDetail residentId={id} />;
}

export default function ResidentDetailPage({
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
      <ResidentDetailContent params={params} />
    </Suspense>
  );
}
