import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { AmenityDetail } from "../_components/amenity-detail";

async function AmenityDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AmenityDetail amenityId={id} />;
}

export default function AmenityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Amenity Details"
        description="View facility schedule, rules, and reserve a time slot."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <AmenityDetailContent params={params} />
      </Suspense>
    </div>
  );
}
