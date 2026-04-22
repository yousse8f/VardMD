import { apiRequest } from "./client";
import type { ApiResponse } from "../../types";

export interface MyConsultationProviderUser {
  id: string; // Add user ID field
  firstName: string;
  lastName: string;
  profilePicture?: string | null;
  staff?: Array<{
    organization: {
      displayName: string;
      address?: string | null;
      city?: string | null;
      state?: string | null;
    };
  }>;
}

export interface MyConsultationProvider {
  id: string;
  profession: string;
  specialties?: string | null;
  rating?: string | number | null;
  user: MyConsultationProviderUser;
}

export interface MyConsultationMemberUser {
  id: string;
  firstName: string;
  lastName: string;
}

export interface MyConsultationMember {
  id: string;
  user: MyConsultationMemberUser;
}

export interface MyConsultationContact {
  id: string;
  contactNo: number;
  type: string;
  scheduledAt?: string | null;
  startedAt?: string | null;
  endedAt?: string | null;
  channel?: string | null;
}

export interface Prescription {
  name: string;
  instructions: string;
  refillable: boolean;
}

export interface LabResult {
  name: string;
  result: string;
  status: string;
  date: Date | string;
}

export interface MyConsultation {
  id: string;
  tenantId: string;
  memberId: string;
  providerId: string;
  subscriptionId?: string | null;
  startedAt?: string | null;
  closedAt?: string | null;
  status: string;
  reason?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  consultationType?: string | null;
  providerType?: string | null;
  amount?: number | string | null;
  currency?: string;
  encounterNotes?: string | null;
  prescriptions?: Prescription[] | null;
  labResults?: LabResult[] | null;
  followupRequired?: boolean;
  followupDate?: string | null;
  provider: MyConsultationProvider;
  member: MyConsultationMember;
  contacts: MyConsultationContact[];
}

export interface UIConsultation {
  id: string;
  provider: {
    id: string;
    userId?: string; // The actual user account ID for presence tracking
    name: string;
    specialty: string;
    photo?: string;
    rating: number;
    location: string;
  };
  scheduledTime: Date;
  type: string;
  status: string;
  reasonForVisit: string;
  amount: number;
  currency: string;
  followupRequired: boolean;
  followupDate?: Date;
  category: 'upcoming' | 'past' | 'followup-required';
  encounterNotes?: string;
  prescriptions?: Prescription[];
  labResults?: LabResult[];
}

export interface PaginatedResponse<T> {
  totalDocs: number;
  limit: number;
  page: number;
  totalPages: number;
  nextPage: number | null;
  prevPage: number | null;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  pagingCounter: number;
  docs: T[];
}

/**
 * Transform API consultation data to UI format
 */
export function transformConsultationToUI(consultation: MyConsultation): UIConsultation {
  // Map status from backend format to UI format
  const statusMap: Record<string, string> = {
    'PENDING': 'pending',
    'CONFIRMED': 'confirmed',
    'IN_PROGRESS': 'in-progress',
    'COMPLETED': 'completed',
    'CANCELED': 'cancelled',
    'CANCELLED': 'cancelled',
  };

  // Determine the scheduled time from contacts or startedAt
  const scheduledTime = consultation.contacts?.[0]?.scheduledAt
    ? new Date(consultation.contacts[0].scheduledAt)
    : consultation.startedAt
      ? new Date(consultation.startedAt)
      : new Date(consultation.createdAt);

  // Get provider location from organization
  const orgInfo = consultation.provider.user.staff?.[0]?.organization;
  const location = orgInfo
    ? `${orgInfo.displayName}${orgInfo.city ? `, ${orgInfo.city}` : ''}`
    : 'Virtual Consultation';

  // Convert amount (handle Decimal type from backend)
  const amount = consultation.amount
    ? typeof consultation.amount === 'string'
      ? parseFloat(consultation.amount)
      : Number(consultation.amount)
    : 15000; // Default amount

  // Determine category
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

  // Get specialty - use specialties or profession
  const specialty = consultation.provider.specialties || consultation.provider.profession || 'General Medicine';

  return {
    id: consultation.id,
    provider: {
      id: consultation.provider.id,
      userId: consultation.provider.user.id, // Add the actual user ID for presence tracking
      name: `Dr. ${consultation.provider.user.firstName} ${consultation.provider.user.lastName}`,
      specialty,
      photo: consultation.provider.user.profilePicture || undefined,
      rating: consultation.provider.rating
        ? typeof consultation.provider.rating === 'string'
          ? parseFloat(consultation.provider.rating)
          : Number(consultation.provider.rating)
        : 4.5,
      location,
    },
    scheduledTime,
    type: consultation.consultationType || 'General Consultation',
    status,
    reasonForVisit: consultation.reason || 'General consultation',
    amount,
    currency: consultation.currency || 'NGN',
    followupRequired: consultation.followupRequired || false,
    followupDate: consultation.followupDate ? new Date(consultation.followupDate) : undefined,
    category,
    encounterNotes: consultation.encounterNotes || undefined,
    prescriptions: consultation.prescriptions as Prescription[] | undefined,
    labResults: consultation.labResults as LabResult[] | undefined,
  };
}

export async function fetchMyConsultations(
  params: { page?: number; limit?: number; status?: string } = {}
) {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.status) searchParams.set("status", params.status);

  const query = searchParams.toString();
  const path = `/consultation/my${query ? `?${query}` : ""}`;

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
            "Unable to fetch consultations for current user",
        };
      }
      return typed.data;
    }

    return res as PaginatedResponse<MyConsultation>;
  });
}


