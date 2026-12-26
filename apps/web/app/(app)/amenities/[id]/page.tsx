import { PageHeader } from "@/components/page-header";
import { AmenityDetail } from "../_components/amenity-detail";

export default async function AmenityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Amenity Details"
        description="View facility schedule, rules, and reserve a time slot."
      />
      <AmenityDetail amenityId={id} />
    </div>
  );
}
