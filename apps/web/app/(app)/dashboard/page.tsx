import { ChartAreaInteractive } from "./_components/chart-area-interactive";
import { DashboardInsights } from "./_components/dashboard-insights";
import { SectionCards } from "./_components/section-cards";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <SectionCards />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
      <DashboardInsights />
    </div>
  );
}
