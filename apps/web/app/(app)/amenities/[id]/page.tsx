import { Suspense } from "react";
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
    <Suspense
      fallback={
        <div className="p-4 lg:p-6">
          <PageLoadingSkeleton />
        </div>
      }
    >
      <AmenityDetailContent params={params} />
    </Suspense>
  );
}
