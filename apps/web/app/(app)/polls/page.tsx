import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PollsList } from "./_components/polls-list";

export const metadata: Metadata = {
  title: "Polls · portl",
  description: "Create society polls, collect votes from residents and guards, and review results.",
};

export default function PollsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Polls"
        description="Create society polls, collect votes from residents and guards, and review results."
      />
      <PollsList />
    </div>
  );
}
