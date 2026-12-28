import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { HelpdeskList } from "./_components/helpdesk-list";

export const metadata: Metadata = {
  title: "Helpdesk · portl",
  description: "Track maintenance requests, assign tickets, and manage resolution timelines.",
};

export default function HelpdeskPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Helpdesk"
        description="Track maintenance requests, assign tickets, and manage resolution timelines."
      />
      <HelpdeskList />
    </div>
  );
}
