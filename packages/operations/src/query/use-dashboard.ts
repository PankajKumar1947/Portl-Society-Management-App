import { useQuery } from "@tanstack/react-query";
import { dashboardQueries, getDashboardOverview } from "@repo/api-client";
import type {
  DashboardOverviewData,
  DashboardOverviewResponse,
  DashboardQueryParams,
} from "@repo/schema";

export const useGetDashboardOverview = (
  params?: Partial<DashboardQueryParams>,
) => {
  return useQuery({
    queryKey: [...dashboardQueries.getOverview.key, params],
    queryFn: () => getDashboardOverview(params),
    select: (response: DashboardOverviewResponse): DashboardOverviewData =>
      response.data,
  });
};
