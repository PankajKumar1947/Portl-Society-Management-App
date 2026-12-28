import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Visitor Pass · portl",
  description: "View pass validity, approval status, and gate scan history.",
};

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
