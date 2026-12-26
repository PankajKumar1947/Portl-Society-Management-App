import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { GuardDetail } from "../_components/guard-detail";

async function GuardDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GuardDetail guardId={id} />;
}

export default function GuardDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Guard Profile"
        description="View duty schedule, verification status, and contact details."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <GuardDetailContent params={params} />
      </Suspense>
    </div>
  );
}
