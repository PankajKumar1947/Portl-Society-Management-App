import z from "zod";
import type { ApiResponse } from "../shared/api.type";
import {
  dashboardOverviewSchema,
  dashboardQuerySchema,
} from "./dashboard.schema";

export type DashboardQueryParams = z.infer<typeof dashboardQuerySchema>;
export type DashboardOverviewData = z.infer<typeof dashboardOverviewSchema>;
export type DashboardOverviewResponse = ApiResponse<DashboardOverviewData>;
