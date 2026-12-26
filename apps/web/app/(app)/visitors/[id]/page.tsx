import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PageLoadingSkeleton } from "@/components/status-state";
import { VisitorPassDetail } from "../_components/visitor-pass-detail";

async function VisitorPassContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VisitorPassDetail logId={id} />;
}

export default function VisitorPassPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Visitor Pass"
        description="View pass validity, approval status, and gate scan history."
      />
      <Suspense fallback={<PageLoadingSkeleton />}>
        <VisitorPassContent params={params} />
      </Suspense>
    </div>
  );
}
