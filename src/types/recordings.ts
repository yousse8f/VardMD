// Recording Types

export type RecordingStatus = 'Complete' | 'Incomplete' | 'InProgress' | 'FlaggedQA' | 'Processing' | 'Failed' | 'Archived' | 'SavedForReview' | 'Corrupted';

export type RecordingPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface Recording {
  id: string;
  videoSessionId?: string;
  fileName: string;
  fileSize: number; // in bytes
  fileUrl: string;
  playbackUrl?: string;
  duration: number; // in seconds
  status: RecordingStatus;
  priority?: RecordingPriority;
  providerId?: string;
  providerName?: string;
  providerRole?: string;
  patientId?: string;
  patientName?: string;
  uploadedAt: string;
  createdAt: string;
  updatedAt: string;
  qcReview?: QCReview;
  flaggedForQA?: boolean;
  flaggedAt?: string;
  flaggedBy?: string;
  metadata?: {
    resolution?: string;
    format?: string;
    codec?: string;
    bitrate?: number;
  };
}

export interface QCReview {
  id?: string;
  recordingId: string;
  score: number; // 1-5
  comments: string;
  reviewedBy: string;
  reviewedAt: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RecordingFilters {
  statuses?: RecordingStatus[];
  providerRoles?: string[];
  dateRange?: {
    from: string; // ISO date string
    to: string; // ISO date string
  };
  durationRange?: {
    min: number; // seconds
    max: number; // seconds
  };
  fileSizeRange?: {
    min: number; // MB
    max: number; // MB
  };
  search?: string; // text search
  page?: number;
  limit?: number;
}

export interface StorageSummary {
  totalRecordings: number;
  totalStorageUsed: number; // in bytes
  storageByStatus: {
    status: RecordingStatus;
    count: number;
    storageUsed: number;
  }[];
  recentUploads: {
    date: string;
    count: number;
    storageUsed: number;
  }[];
  averageFileSize: number; // in bytes
  largestRecording: {
    id: string;
    fileName: string;
    fileSize: number;
  };
}

export interface PaginatedRecordingsResponse {
  data: Recording[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface RecordingPlaybackUrl {
  playbackUrl: string;
  expiresAt?: string;
}

export interface UpdateRecordingStatusRequest {
  status: RecordingStatus;
  notes?: string;
}

export interface FlagRecordingRequest {
  score?: number;
  comments: string;
  reviewedBy: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}

