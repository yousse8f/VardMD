import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "../../lib/api/auth";
import { queryKeys } from "../../lib/queryKeys";

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: fetchCurrentUser,
  });
}


