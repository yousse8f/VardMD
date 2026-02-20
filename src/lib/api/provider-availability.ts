import { apiRequest } from "./client";

export interface AvailabilitySlot {
  status: "ON" | "OFF";
  tz: string;
  weekday: number; // 0-6 (Sun-Sat) or 1-7 depending on backend; backend sample showed 1 for Monday
  startTime?: string; // "HH:mm"
  endTime?: string;   // "HH:mm"
  effectiveFrom?: string; // ISO string
  effectiveTo?: string;   // ISO string
}

export interface CreateAvailabilityPayload {
  providerId: string;
  slots: AvailabilitySlot[];
}

export async function createProviderAvailability(payload: CreateAvailabilityPayload) {
  return apiRequest<any>("/provider-availability", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}



