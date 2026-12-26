import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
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
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Resident Profile"
        description="View contact details, flat allotment, and registered vehicles."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <ResidentDetailContent params={params} />
      </Suspense>
    </div>
  );
}
