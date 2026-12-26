import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { TowerDetail } from "../_components/tower-detail";

async function TowerDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TowerDetail towerId={id} />;
}

export default function TowerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Tower Details"
        description="Inspect tower information and manage flat units."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <TowerDetailContent params={params} />
      </Suspense>
    </div>
  );
}
