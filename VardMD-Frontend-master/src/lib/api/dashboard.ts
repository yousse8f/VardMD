import { apiRequest } from "./client";
import type { ApiResponse } from "../../types";

export interface DashboardSummary {
  totalPatients: number;
  upcomingAppointments: number;
  criticalAlerts: number;
  pendingResults: number;
}

export async function fetchDashboardSummary(role: string) {
  return apiRequest<ApiResponse<DashboardSummary> | DashboardSummary>(
    `/dashboard/summary?role=${encodeURIComponent(role)}`
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<DashboardSummary>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message:
            typed.error?.message ??
            "Unable to fetch dashboard summary for current user",
        };
      }
      return typed.data;
    }
    return res as DashboardSummary;
  });
}


