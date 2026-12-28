"use client";

import { useGetDashboardOverview } from "@repo/operations";
import { StatusStateCard } from "@/components/status-state";
import { ChartAreaInteractive } from "./chart-area-interactive";
import { DashboardInsights } from "./dashboard-insights";
import { SectionCards } from "./section-cards";

export function DashboardView() {
  const { data, isLoading, error, refetch } = useGetDashboardOverview({
    days: 90,
  });

  if (error && !data) {
    return (
      <div className="p-4 lg:p-6">
        <StatusStateCard
          title="Unable to load dashboard"
          description="We could not fetch your society overview."
          actionLabel="Retry"
          onAction={() => {
            void refetch();
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <SectionCards summary={data?.summary} isLoading={isLoading} />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive gateActivity={data?.gateActivity} />
      </div>
      <DashboardInsights data={data} />
    </div>
  );
}
