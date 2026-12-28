import type { Metadata } from "next";
import { Suspense } from "react";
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

export const metadata: Metadata = {
  title: "Tower Details · portl",
  description: "Inspect tower information and manage flat units.",
};

export default function TowerDetailPage({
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
      <TowerDetailContent params={params} />
    </Suspense>
  );
}
