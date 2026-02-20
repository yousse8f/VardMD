import { apiRequest } from "./client";
import { API_BASE_URL, getAuthToken } from "./config";
import type {
  Recording,
  RecordingFilters,
  StorageSummary,
  RecordingPlaybackUrl,
  UpdateRecordingStatusRequest,
  FlagRecordingRequest,
  QCReview,
  PaginatedRecordingsResponse,
  ApiResponse,
} from "../../types/recordings";

/**
 * Upload a recording file
 */
export async function uploadRecording(
  file: File,
  videoSessionId?: string
): Promise<ApiResponse<Recording>> {
  const formData = new FormData();
  formData.append("recording", file);
  if (videoSessionId) {
    formData.append("videoSessionId", videoSessionId);
  }

  const token = getAuthToken();
  const url = `${API_BASE_URL}/super-admin/upload-recording`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      // Don't set Content-Type - browser will set it with boundary
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `Upload failed with status ${response.status}`,
    }));
    throw {
      status: response.status,
      message: error.message || error.error?.message || "Failed to upload recording",
    };
  }

  const data = await response.json();
  return data;
}

/**
 * Get list of recordings with pagination and filters
 */
export async function getRecordings(
  params: RecordingFilters = {}
): Promise<PaginatedRecordingsResponse> {
  const searchParams = new URLSearchParams();
  
  if (params.statuses && params.statuses.length > 0) {
    params.statuses.forEach((status) => searchParams.append("statuses", status));
  }
  if (params.providerRoles && params.providerRoles.length > 0) {
    params.providerRoles.forEach((role) => searchParams.append("providerRoles", role));
  }
  if (params.dateRange) {
    if (params.dateRange.from) searchParams.set("dateFrom", params.dateRange.from);
    if (params.dateRange.to) searchParams.set("dateTo", params.dateRange.to);
  }
  if (params.durationRange) {
    if (params.durationRange.min !== undefined) searchParams.set("durationMin", String(params.durationRange.min));
    if (params.durationRange.max !== undefined) searchParams.set("durationMax", String(params.durationRange.max));
  }
  if (params.fileSizeRange) {
    if (params.fileSizeRange.min !== undefined) searchParams.set("fileSizeMin", String(params.fileSizeRange.min));
    if (params.fileSizeRange.max !== undefined) searchParams.set("fileSizeMax", String(params.fileSizeRange.max));
  }
  if (params.search) searchParams.set("search", params.search);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));

  const query = searchParams.toString();
  const path = `/super-admin/recordings${query ? `?${query}` : ""}`;

  // Use direct fetch to avoid apiRequest's automatic unwrapping of body.data
  // The API returns { data: [...], meta: {...} } directly, not wrapped in { success: true, data: {...} }
  const token = getAuthToken();
  const url = `${API_BASE_URL}${path}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `Request failed with status ${response.status}`,
    }));
    throw {
      status: response.status,
      message: error.message || error.error?.message || "Failed to fetch recordings",
    };
  }

  const body = await response.json();
  
  // Handle both wrapped and unwrapped responses
  if ("success" in body) {
    const typed = body as ApiResponse<PaginatedRecordingsResponse>;
    if (!typed.success || !typed.data) {
      throw {
        status: 200,
        message: typed.error?.message ?? "Unable to fetch recordings",
      };
    }
    return typed.data;
  }
  
  // The API returns { data: [...], meta: {...} } directly
  // Check if it has both data and meta properties
  if (body && typeof body === "object" && "data" in body && "meta" in body) {
    return body as PaginatedRecordingsResponse;
  }
  
  // Fallback: if apiRequest unwrapped it incorrectly, try to reconstruct
  // This shouldn't happen with direct fetch, but keeping for safety
  return body as PaginatedRecordingsResponse;
}

/**
 * Get single recording details
 */
export async function getRecordingDetails(recordingId: string): Promise<Recording> {
  return apiRequest<ApiResponse<Recording> | Recording>(
    `/super-admin/recordings/${recordingId}`
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<Recording>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Unable to fetch recording details",
        };
      }
      return typed.data;
    }
    return res as Recording;
  });
}

/**
 * Get playback URL for a recording
 */
export async function getPlaybackUrl(recordingId: string): Promise<RecordingPlaybackUrl> {
  return apiRequest<ApiResponse<RecordingPlaybackUrl> | RecordingPlaybackUrl>(
    `/super-admin/recordings/${recordingId}/playback-url`
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<RecordingPlaybackUrl>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Unable to get playback URL",
        };
      }
      return typed.data;
    }
    return res as RecordingPlaybackUrl;
  });
}

/**
 * Download a recording file
 */
export async function downloadRecording(recordingId: string): Promise<Blob> {
  const token = getAuthToken();
  const url = `${API_BASE_URL}/super-admin/recordings/${recordingId}/download`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `Download failed with status ${response.status}`,
    }));
    throw {
      status: response.status,
      message: error.message || error.error?.message || "Failed to download recording",
    };
  }

  return response.blob();
}

/**
 * Advanced search for recordings
 */
export async function advancedSearchRecordings(
  filters: RecordingFilters
): Promise<PaginatedRecordingsResponse> {
  return apiRequest<ApiResponse<PaginatedRecordingsResponse> | PaginatedRecordingsResponse>(
    `/super-admin/recordings/advanced-search`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(filters),
    }
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<PaginatedRecordingsResponse>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Search failed",
        };
      }
      return typed.data;
    }
    return res as PaginatedRecordingsResponse;
  });
}

/**
 * Submit QC review for a recording
 */
export async function submitQCReview(
  recordingId: string,
  review: FlagRecordingRequest
): Promise<ApiResponse<QCReview>> {
  return apiRequest<ApiResponse<QCReview>>(`/super-admin/recordings/${recordingId}/qc`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(review),
  });
}

/**
 * Flag a recording for QA
 */
export async function flagRecordingForQA(
  recordingId: string,
  data: FlagRecordingRequest
): Promise<ApiResponse<Recording>> {
  return apiRequest<ApiResponse<Recording>>(`/super-admin/recordings/${recordingId}/flag`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

/**
 * Update recording status
 */
export async function updateRecordingStatus(
  recordingId: string,
  status: UpdateRecordingStatusRequest
): Promise<ApiResponse<Recording>> {
  return apiRequest<ApiResponse<Recording>>(`/super-admin/recordings/${recordingId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(status),
  });
}

/**
 * Get storage summary
 */
export async function getStorageSummary(): Promise<StorageSummary> {
  return apiRequest<ApiResponse<StorageSummary> | StorageSummary>(
    `/super-admin/storage/recordings/summary`
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<StorageSummary>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Unable to fetch storage summary",
        };
      }
      return typed.data;
    }
    return res as StorageSummary;
  });
}

/**
 * Export recordings as CSV
 */
export async function exportRecordingsCSV(params: RecordingFilters = {}): Promise<Blob> {
  const searchParams = new URLSearchParams();
  
  if (params.statuses && params.statuses.length > 0) {
    params.statuses.forEach((status) => searchParams.append("statuses", status));
  }
  if (params.providerRoles && params.providerRoles.length > 0) {
    params.providerRoles.forEach((role) => searchParams.append("providerRoles", role));
  }
  if (params.dateRange) {
    if (params.dateRange.from) searchParams.set("dateFrom", params.dateRange.from);
    if (params.dateRange.to) searchParams.set("dateTo", params.dateRange.to);
  }
  if (params.search) searchParams.set("search", params.search);

  const query = searchParams.toString();
  const token = getAuthToken();
  const url = `${API_BASE_URL}/super-admin/recordings/export/csv${query ? `?${query}` : ""}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `Export failed with status ${response.status}`,
    }));
    throw {
      status: response.status,
      message: error.message || error.error?.message || "Failed to export recordings",
    };
  }

  return response.blob();
}

