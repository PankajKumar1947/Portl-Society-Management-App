import { PageHeader } from "@/components/page-header";
import { TowerDetail } from "../_components/tower-detail";

export default async function TowerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Tower Details"
        description="Inspect tower information and manage flat units."
      />
      <TowerDetail towerId={id} />
    </div>
  );
}
