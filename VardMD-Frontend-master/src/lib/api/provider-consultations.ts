import { apiRequest } from "./client";
import { MyConsultation, PaginatedResponse, transformConsultationToUI, UIConsultation } from "./consultations";
import type { ApiResponse } from "../../types";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

/**
 * Fetch consultations for the current provider
 * Backend uses auth token to scope to provider
 */
export async function fetchProviderConsultations(
  params: { page?: number; limit?: number; status?: string } = {}
) {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.status) searchParams.set("status", params.status);

  const query = searchParams.toString();
  const path = `/consultation/provider${query ? `?${query}` : ""}`;

  return apiRequest<ApiResponse<PaginatedResponse<MyConsultation>> | PaginatedResponse<MyConsultation>>(
    path
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<PaginatedResponse<MyConsultation>>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message:
            typed.error?.message ??
            "Unable to fetch consultations for provider",
        };
      }
      return typed.data;
    }

    return res as PaginatedResponse<MyConsultation>;
  });
}

/**
 * Confirm a consultation (provider accepts)
 */
export async function confirmConsultation(
  consultationId: string,
  notes?: string
) {
  const payload: { status: string; notes?: string } = {
    status: "CONFIRMED",
  };
  
  if (notes) {
    payload.notes = notes;
  }

  return apiRequest<ApiResponse<any>>(
    `/consultation/${consultationId}/confirm-consultation`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    }
  ).then((res) => {
    if ("success" in res && !res.success) {
      throw {
        message: res.error?.message ?? "Failed to confirm consultation",
      };
    }
    return res;
  });
}

/**
 * Reject a consultation (provider declines)
 */
export async function rejectConsultation(
  consultationId: string,
  reason: string
) {
  const payload = {
    status: "REJECTED",
    notes: reason,
  };

  return apiRequest<ApiResponse<any>>(
    `/consultation/${consultationId}/confirm-consultation`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    }
  ).then((res) => {
    if ("success" in res && !res.success) {
      throw {
        message: res.error?.message ?? "Failed to reject consultation",
      };
    }
    return res;
  });
}

/**
 * React Query hook to fetch provider consultations
 */
export function useProviderConsultations(params: {
  page?: number;
  limit?: number;
  status?: string;
} = {}) {
  return useQuery({
    queryKey: ["provider-consultations", params],
    queryFn: () => fetchProviderConsultations(params),
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: true,
  });
}

/**
 * React Query mutation to confirm consultation
 */
export function useConfirmConsultation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) =>
      confirmConsultation(id, notes),
    onSuccess: () => {
      // Invalidate and refetch consultations
      queryClient.invalidateQueries({ queryKey: ["provider-consultations"] });
      toast.success("Consultation confirmed successfully");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to confirm consultation";
      toast.error(message);
    },
  });
}

/**
 * React Query mutation to reject consultation
 */
export function useRejectConsultation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      rejectConsultation(id, reason),
    onSuccess: () => {
      // Invalidate and refetch consultations
      queryClient.invalidateQueries({ queryKey: ["provider-consultations"] });
      toast.success("Consultation rejected");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to reject consultation";
      toast.error(message);
    },
  });
}

/**
 * Interface for provider worklist consultation (shows patient info)
 */
export interface ProviderWorklistConsultation {
  id: string;
  patient: {
    name: string;
    userId: string;
    memberId: string;
  };
  reason: string;
  scheduledTime: Date;
  type: string;
  status: string;
  mode: string;
  lastVisit?: Date;
  amount: number;
  currency: string;
  followupRequired: boolean;
  followupDate?: Date;
  category: 'upcoming' | 'past' | 'followup-required';
}

/**
 * Transform provider consultations to UI format (shows patient info, not provider)
 */
export function transformProviderConsultationsToUI(
  consultations: MyConsultation[]
): ProviderWorklistConsultation[] {
  return consultations.map(consultation => {
    const statusMap: Record<string, string> = {
      'PENDING': 'waiting',
      'CONFIRMED': 'scheduled',
      'IN_PROGRESS': 'in_progress',
      'COMPLETED': 'completed',
      'CANCELED': 'cancelled',
      'CANCELLED': 'cancelled',
    };

    const scheduledTime = consultation.contacts?.[0]?.scheduledAt 
      ? new Date(consultation.contacts[0].scheduledAt)
      : consultation.startedAt 
      ? new Date(consultation.startedAt)
      : new Date(consultation.createdAt);

    const amount = consultation.amount 
      ? typeof consultation.amount === 'string' 
        ? parseFloat(consultation.amount) 
        : Number(consultation.amount)
      : 15000;

    const now = new Date();
    const status = statusMap[consultation.status] || consultation.status.toLowerCase();
    
    let category: 'upcoming' | 'past' | 'followup-required';
    if (consultation.followupRequired && status === 'completed') {
      category = 'followup-required';
    } else if (status === 'completed' || status === 'cancelled') {
      category = 'past';
    } else {
      category = 'upcoming';
    }

    // Extract patient name from member
    const patientName = `${consultation.member.user.firstName} ${consultation.member.user.lastName}`;

    return {
      id: consultation.id,
      patient: {
        name: patientName,
        userId: consultation.member.user.id || '', // Patient's user ID
        memberId: consultation.memberId,
      },
      reason: consultation.reason || 'General consultation',
      scheduledTime,
      type: consultation.consultationType || 'General Consultation',
      status,
      mode: consultation.consultationType || 'virtual',
      lastVisit: consultation.startedAt ? new Date(consultation.startedAt) : undefined,
      amount,
      currency: consultation.currency || 'NGN',
      followupRequired: consultation.followupRequired || false,
      followupDate: consultation.followupDate ? new Date(consultation.followupDate) : undefined,
      category,
    };
  });
}


