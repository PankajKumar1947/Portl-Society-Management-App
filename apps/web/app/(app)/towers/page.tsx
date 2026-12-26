import { PageHeader } from "@/components/page-header";
import { TowersList } from "./_components/towers-list";

export default function TowersPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Towers & Apartments"
        description="Manage residential blocks, floors, and flat units."
      />
      <TowersList />
    </div>
  );
}
