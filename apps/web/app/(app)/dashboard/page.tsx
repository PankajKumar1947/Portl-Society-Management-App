import data from "@/content/dashboard-data.json";
import { dashboardContent } from "@/content/dashboard";
import { ChartAreaInteractive } from "./_components/chart-area-interactive";
import { DataTable as DashboardDataTable } from "./_components/dashboard-data-table";
import { SectionCards } from "./_components/section-cards";
import { SessionOverview } from "./_components/session-overview";

export const instant = false;

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <SectionCards cards={dashboardContent.cards} />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
      <DashboardDataTable data={data} />
      <div className="px-4 lg:px-6">
        <SessionOverview />
      </div>
    </div>
  );
}
