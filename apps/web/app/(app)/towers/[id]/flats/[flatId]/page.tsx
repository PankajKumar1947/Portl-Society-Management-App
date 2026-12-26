import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { FlatDetail } from "../../../_components/flat-detail";

async function FlatDetailContent({
  params,
}: {
  params: Promise<{ id: string; flatId: string }>;
}) {
  const { id, flatId } = await params;
  return <FlatDetail towerId={id} flatId={flatId} />;
}

export default function FlatDetailPage({
  params,
}: {
  params: Promise<{ id: string; flatId: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Flat Details"
        description="View unit specifications and occupancy status."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <FlatDetailContent params={params} />
      </Suspense>
    </div>
  );
}
