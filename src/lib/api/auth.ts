import { apiRequest } from "./client";
import type { ApiResponse } from "../../types";

export interface CurrentUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

export async function fetchCurrentUser() {
  return apiRequest<ApiResponse<CurrentUser> | CurrentUser>("/auth/me").then(
    (res) => {
      if ("success" in (res as any)) {
        const typed = res as ApiResponse<CurrentUser>;
        if (!typed.success || !typed.data) {
          throw {
            status: 200,
            message:
              typed.error?.message ?? "Unable to fetch current user details",
          };
        }
        return typed.data;
      }
      return res as CurrentUser;
    }
  );
}


