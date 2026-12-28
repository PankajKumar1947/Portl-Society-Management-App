import { Suspense } from "react";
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
    <Suspense
      fallback={
        <div className="p-4 lg:p-6">
          <PageLoadingSkeleton />
        </div>
      }
    >
      <VisitorPassContent params={params} />
    </Suspense>
  );
}
