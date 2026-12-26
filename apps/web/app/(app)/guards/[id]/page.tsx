import { PageHeader } from "@/components/page-header";
import { GuardDetail } from "../_components/guard-detail";

export default async function GuardDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Guard Profile"
        description="View duty schedule, verification status, and contact details."
      />
      <GuardDetail guardId={id} />
    </div>
  );
}
