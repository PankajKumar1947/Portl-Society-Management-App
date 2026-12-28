import type { Metadata } from "next";
import { Suspense } from "react";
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

export const metadata: Metadata = {
  title: "Guard Profile · portl",
  description: "View contact details, gate assignment, and verification status.",
};

export default function GuardDetailPage({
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
      <GuardDetailContent params={params} />
    </Suspense>
  );
}
