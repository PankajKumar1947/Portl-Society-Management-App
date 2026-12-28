import type { Metadata } from "next";
import { Suspense } from "react";
import { PageLoadingSkeleton } from "@/components/status-state";
import { HelpdeskDetail } from "../_components/helpdesk-detail";

async function HelpdeskDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <HelpdeskDetail ticketId={id} />;
}

export const metadata: Metadata = {
  title: "Ticket Details · portl",
  description: "Review helpdesk ticket details, status updates, and resolution timeline.",
};

export default function HelpdeskDetailPage({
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
      <HelpdeskDetailContent params={params} />
    </Suspense>
  );
}
