import { useQuery } from "@tanstack/react-query";
import { fetchDashboardSummary } from "../../lib/api/dashboard";
import { queryKeys } from "../../lib/queryKeys";

export function useDashboardSummary(role: string) {
  return useQuery({
    queryKey: queryKeys.dashboardSummary(role),
    queryFn: () => fetchDashboardSummary(role),
    enabled: !!role,
  });
}


