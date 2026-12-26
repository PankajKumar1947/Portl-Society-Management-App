import { PageHeader } from "@/components/page-header";
import { ResidentsList } from "./_components/residents-list";

export default function ResidentsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Residents Directory"
        description="View and manage society residents, flat allotments, and vehicles."
      />
      <ResidentsList />
    </div>
  );
}
