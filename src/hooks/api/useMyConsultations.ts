import { useQuery } from "@tanstack/react-query";
import { fetchMyConsultations } from "../../lib/api/consultations";
import { queryKeys } from "../../lib/queryKeys";

export type MyConsultationsTab = "upcoming" | "past" | "followup";

export interface UseMyConsultationsOptions {
  tab?: MyConsultationsTab;
  page?: number;
  limit?: number;
}

export function useMyConsultations(options: UseMyConsultationsOptions = {}) {
  const { tab = "upcoming", page = 1, limit = 50 } = options;

  // Don't filter by status on the backend - we'll categorize client-side
  // This allows us to properly categorize consultations based on multiple criteria
  // (status, followupRequired, etc.)

  return useQuery({
    queryKey: queryKeys.myConsultations(tab, page),
    queryFn: () => fetchMyConsultations({ page, limit }),
    staleTime: 30000, // Cache for 30 seconds
  });
}


