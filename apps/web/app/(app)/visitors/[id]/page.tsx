import { PageHeader } from "@/components/page-header";
import { VisitorPassDetail } from "../_components/visitor-pass-detail";

export default async function VisitorPassPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Visitor Pass"
        description="View pass validity, approval status, and gate scan history."
      />
      <VisitorPassDetail logId={id} />
    </div>
  );
}
