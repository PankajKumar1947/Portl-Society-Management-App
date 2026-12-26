import { PageHeader } from "@/components/page-header";
import { ResidentDetail } from "../_components/resident-detail";

export default async function ResidentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Resident Profile"
        description="View contact details, flat allotment, and registered vehicles."
      />
      <ResidentDetail residentId={id} />
    </div>
  );
}
