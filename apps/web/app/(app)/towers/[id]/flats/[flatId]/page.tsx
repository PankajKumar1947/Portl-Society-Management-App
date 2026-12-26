import { PageHeader } from "@/components/page-header";
import { FlatDetail } from "../../../_components/flat-detail";

export default async function FlatDetailPage({
  params,
}: {
  params: Promise<{ id: string; flatId: string }>;
}) {
  const { id, flatId } = await params;

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Flat Details"
        description="View unit specifications and occupancy status."
      />
      <FlatDetail towerId={id} flatId={flatId} />
    </div>
  );
}
