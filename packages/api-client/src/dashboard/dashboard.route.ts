import type {
  DashboardOverviewResponse,
  DashboardQueryParams,
} from "@repo/schema";
import { apiClient } from "../services/axios-instance";
import { dashboardQueries } from "./dashboard.query";

export const getDashboardOverview = async (
  params?: Partial<DashboardQueryParams>,
): Promise<DashboardOverviewResponse> => {
  const res = await apiClient.get(dashboardQueries.getOverview.endpoint, {
    params,
  });
  return res.data;
};
