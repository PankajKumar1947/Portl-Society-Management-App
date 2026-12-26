import { PageHeader } from "@/components/page-header";
import { ComplaintsList } from "./_components/complaints-list";

export default function ComplaintsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Complaints"
        description="Review resident complaints, assign staff, and track resolution progress."
      />
      <ComplaintsList />
    </div>
  );
}
