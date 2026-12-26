import { PageHeader } from "@/components/page-header";
import { AmenitiesList } from "./_components/amenities-list";

export default function AmenitiesPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Amenities"
        description="Browse society facilities, check availability, and reserve time slots."
      />
      <AmenitiesList />
    </div>
  );
}
