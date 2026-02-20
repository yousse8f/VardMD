import { apiRequest } from "./client";
import { API_BASE_URL, getAuthToken } from "./config";

/**
 * VideoSession Types
 */
export interface VideoSession {
  id: string;
  consultationId: string;
  providerId: string;
  memberId: string;
  providerJoinedAt?: string | null;
  memberJoinedAt?: string | null;
  endedAt?: string | null;
  recordingUrl?: string | null;
  createdAt: string;
}

export interface CreateVideoSessionRequest {
  consultationId: string;
  memberId: string;
  callType: 'video' | 'audio';
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    message: string;
    code?: string;
  };
}

/**
 * Create a new video session when a call starts
 */
export async function createVideoSession(
  data: CreateVideoSessionRequest
): Promise<VideoSession> {
  return apiRequest<ApiResponse<VideoSession> | VideoSession>(
    `/video-sessions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<VideoSession>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Failed to create video session",
        };
      }
      return typed.data;
    }
    return res as VideoSession;
  });
}

/**
 * Update video session when member joins
 */
export async function memberJoinedSession(sessionId: string): Promise<VideoSession> {
  return apiRequest<ApiResponse<VideoSession> | VideoSession>(
    `/video-sessions/${sessionId}/member-joined`,
    {
      method: "PATCH",
    }
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<VideoSession>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Failed to update video session",
        };
      }
      return typed.data;
    }
    return res as VideoSession;
  });
}

/**
 * End a video session
 */
export async function endVideoSession(sessionId: string): Promise<VideoSession> {
  return apiRequest<ApiResponse<VideoSession> | VideoSession>(
    `/video-sessions/${sessionId}/end`,
    {
      method: "PATCH",
    }
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<VideoSession>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Failed to end video session",
        };
      }
      return typed.data;
    }
    return res as VideoSession;
  });
}

/**
 * Get video session details
 */
export async function getVideoSession(sessionId: string): Promise<VideoSession> {
  return apiRequest<ApiResponse<VideoSession> | VideoSession>(
    `/video-sessions/${sessionId}`
  ).then((res) => {
    if ("success" in (res as any)) {
      const typed = res as ApiResponse<VideoSession>;
      if (!typed.success || !typed.data) {
        throw {
          status: 200,
          message: typed.error?.message ?? "Failed to get video session",
        };
      }
      return typed.data;
    }
    return res as VideoSession;
  });
}

/**
 * Get active video session for a consultation
 */
export async function getActiveSessionByConsultation(
  consultationId: string
): Promise<VideoSession | null> {
  try {
    return await apiRequest<ApiResponse<VideoSession> | VideoSession>(
      `/video-sessions/consultation/${consultationId}/active`
    ).then((res) => {
      if ("success" in (res as any)) {
        const typed = res as ApiResponse<VideoSession>;
        if (!typed.success || !typed.data) {
          return null;
        }
        return typed.data;
      }
      return res as VideoSession;
    });
  } catch {
    return null;
  }
}

/**
 * Upload a recording for a video session (full upload)
 */
export async function uploadSessionRecording(
  file: Blob,
  videoSessionId: string,
  fileName: string,
  duration?: number,
  recordingType?: 'patient' | 'doctor'
): Promise<any> {
  const formData = new FormData();
  formData.append("recording", file, fileName);
  formData.append("videoSessionId", videoSessionId);
  formData.append("fileName", fileName);
  if (duration) {
    formData.append("duration", String(Math.round(duration)));
  }
  if (recordingType) {
    formData.append("recordingType", recordingType);
  }

  const token = getAuthToken();
  const url = `${API_BASE_URL}/super-admin/upload-recording`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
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

  return response.json();
}

/**
 * Upload a recording chunk during a call (for streaming uploads)
 * This allows real-time upload to prevent data loss if the tab is closed
 */
export async function uploadRecordingChunk(
  chunk: Blob,
  videoSessionId: string,
  uploadId: string,
  chunkIndex: number,
  totalChunks: number,
  fileName: string,
  mimeType: string,
  recordingType?: 'patient' | 'doctor'
): Promise<any> {
  // Validate inputs
  if (!chunk || chunk.size === 0) {
    throw {
      status: 400,
      message: "Chunk data is empty or invalid",
    };
  }

  if (!videoSessionId || !uploadId) {
    throw {
      status: 400,
      message: "videoSessionId and uploadId are required",
    };
  }

  if (chunkIndex < 0 || isNaN(chunkIndex)) {
    throw {
      status: 400,
      message: "Invalid chunkIndex",
    };
  }

  // Check chunk size (50MB limit - matches backend)
  const MAX_CHUNK_SIZE = 50 * 1024 * 1024; // 50MB
  if (chunk.size > MAX_CHUNK_SIZE) {
    throw {
      status: 413,
      message: `Chunk size (${chunk.size} bytes) exceeds maximum allowed size of ${MAX_CHUNK_SIZE} bytes`,
    };
  }

  const formData = new FormData();
  // Use a filename with .webm extension (browsers only support WebM recording)
  const chunkFileName = `chunk-${chunkIndex}.webm`;
  formData.append("chunk", chunk, chunkFileName);
  formData.append("videoSessionId", videoSessionId);
  formData.append("uploadId", uploadId);
  formData.append("chunkIndex", String(chunkIndex));
  formData.append("totalChunks", String(totalChunks));
  formData.append("fileName", fileName);
  formData.append("mimeType", mimeType);
  if (recordingType) {
    formData.append("recordingType", recordingType);
  }

  const token = getAuthToken();
  const url = `${API_BASE_URL}/super-admin/recordings/chunk`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        // Don't set Content-Type header - browser will set it with boundary for multipart/form-data
      },
      body: formData,
    });

    if (!response.ok) {
      let errorMessage = `Chunk upload failed with status ${response.status}`;
      let errorData: any = null;

      try {
        errorData = await response.json();
        errorMessage = errorData.message || errorData.error?.message || errorMessage;
      } catch (parseError) {
        // If response is not JSON, try to get text
        try {
          const text = await response.text();
          if (text) errorMessage = text;
        } catch {
          // Ignore parse errors
        }
      }

      // Provide more specific error messages based on status code
      if (response.status === 413) {
        errorMessage = "Chunk size too large. Maximum size is 50MB per chunk.";
      } else if (response.status === 400) {
        errorMessage = errorMessage || "Invalid chunk data or missing required fields.";
      } else if (response.status === 404) {
        errorMessage = "Video session not found. Recording may have been cancelled.";
      } else if (response.status >= 500) {
        errorMessage = "Server error while uploading chunk. Please try again.";
      }

      const error: any = {
        status: response.status,
        message: errorMessage,
      };

      // Include additional error data if available
      if (errorData) {
        error.data = errorData;
      }

      throw error;
    }

    return await response.json();
  } catch (error: any) {
    // Re-throw if it's already our formatted error
    if (error.status && error.message) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw {
        status: 0,
        message: "Network error: Failed to connect to server. Please check your connection.",
      };
    }

    // Handle other errors
    throw {
      status: 0,
      message: error.message || "Failed to upload chunk",
    };
  }
}

/**
 * Finalize a chunked recording upload - assembles chunks on the server
 */
export async function finalizeRecordingUpload(
  videoSessionId: string,
  uploadId: string,
  duration: number,
  fileName: string,
  recordingType?: 'patient' | 'doctor'
): Promise<any> {
  const token = getAuthToken();
  const url = `${API_BASE_URL}/super-admin/recordings/finalize`;

  const body: any = {
    videoSessionId,
    uploadId,
    duration,
    fileName,
  };
  if (recordingType) {
    body.recordingType = recordingType;
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `Finalize failed with status ${response.status}`,
    }));
    throw {
      status: response.status,
      message: error.message || error.error?.message || "Failed to finalize recording",
    };
  }

  return response.json();
}

