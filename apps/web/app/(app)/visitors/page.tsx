import { PageHeader } from "@/components/page-header";
import { VisitorsList } from "./_components/visitors-list";

export default function VisitorsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Visitors & Gate Passes"
        description="Pre-approve guests, manage entry requests, and track gate activity."
      />
      <VisitorsList />
    </div>
  );
}
