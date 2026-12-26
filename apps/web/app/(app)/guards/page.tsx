import { PageHeader } from "@/components/page-header";
import { GuardsList } from "./_components/guards-list";

export default function GuardsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Security Guards"
        description="Manage gate personnel, shift schedules, and police verification."
      />
      <GuardsList />
    </div>
  );
}
