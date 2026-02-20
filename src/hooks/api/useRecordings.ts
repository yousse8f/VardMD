import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getRecordings,
  getRecordingDetails,
  getPlaybackUrl,
  downloadRecording,
  advancedSearchRecordings,
  submitQCReview,
  flagRecordingForQA,
  updateRecordingStatus,
  getStorageSummary,
  exportRecordingsCSV,
  uploadRecording,
} from "../../lib/api/recordings";
import type {
  RecordingFilters,
  UpdateRecordingStatusRequest,
  FlagRecordingRequest,
} from "../../types/recordings";

/**
 * Query key factory for recordings
 */
export const recordingQueryKeys = {
  all: ["recordings"] as const,
  lists: () => [...recordingQueryKeys.all, "list"] as const,
  list: (filters: RecordingFilters) => [...recordingQueryKeys.lists(), filters] as const,
  details: () => [...recordingQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...recordingQueryKeys.details(), id] as const,
  playback: (id: string) => [...recordingQueryKeys.all, "playback", id] as const,
  storage: () => [...recordingQueryKeys.all, "storage"] as const,
};

/**
 * Fetch recordings list with filters
 */
export function useRecordings(filters: RecordingFilters = {}) {
  return useQuery({
    queryKey: recordingQueryKeys.list(filters),
    queryFn: () => getRecordings(filters),
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: true,
  });
}

/**
 * Fetch single recording details
 */
export function useRecordingDetails(recordingId: string | null) {
  return useQuery({
    queryKey: recordingQueryKeys.detail(recordingId || ""),
    queryFn: () => getRecordingDetails(recordingId!),
    enabled: !!recordingId,
    staleTime: 60000, // 1 minute
  });
}

/**
 * Get playback URL for a recording
 */
export function useRecordingPlaybackUrl(recordingId: string | null) {
  return useQuery({
    queryKey: recordingQueryKeys.playback(recordingId || ""),
    queryFn: () => getPlaybackUrl(recordingId!),
    enabled: !!recordingId,
    staleTime: 5 * 60 * 1000, // 5 minutes (playback URLs might expire)
  });
}

/**
 * Fetch storage summary
 */
export function useStorageSummary() {
  return useQuery({
    queryKey: recordingQueryKeys.storage(),
    queryFn: () => getStorageSummary(),
    staleTime: 60000, // 1 minute
    refetchOnWindowFocus: true,
  });
}

/**
 * Mutation to upload a recording
 */
export function useUploadRecording() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, videoSessionId }: { file: File; videoSessionId?: string }) =>
      uploadRecording(file, videoSessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.storage() });
      toast.success("Recording uploaded successfully");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to upload recording";
      toast.error(message);
    },
  });
}

/**
 * Mutation to update recording status
 */
export function useUpdateRecordingStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ recordingId, status }: { recordingId: string; status: UpdateRecordingStatusRequest }) =>
      updateRecordingStatus(recordingId, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.detail(variables.recordingId) });
      toast.success("Recording status updated successfully");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to update recording status";
      toast.error(message);
    },
  });
}

/**
 * Mutation to submit QC review
 */
export function useSubmitQCReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ recordingId, review }: { recordingId: string; review: FlagRecordingRequest }) =>
      submitQCReview(recordingId, review),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.detail(variables.recordingId) });
      toast.success("QC review submitted successfully");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to submit QC review";
      toast.error(message);
    },
  });
}

/**
 * Mutation to flag recording for QA
 */
export function useFlagRecording() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ recordingId, data }: { recordingId: string; data: FlagRecordingRequest }) =>
      flagRecordingForQA(recordingId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.detail(variables.recordingId) });
      toast.success("Recording flagged for QA");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to flag recording";
      toast.error(message);
    },
  });
}

/**
 * Mutation to download recording
 */
export function useDownloadRecording() {
  return useMutation({
    mutationFn: (recordingId: string) => downloadRecording(recordingId),
    onSuccess: (blob, recordingId) => {
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `recording-${recordingId}.${blob.type.includes("video") ? "mp4" : "wav"}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Recording download started");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to download recording";
      toast.error(message);
    },
  });
}

/**
 * Mutation to export recordings as CSV
 */
export function useExportRecordings() {
  return useMutation({
    mutationFn: (filters: RecordingFilters) => exportRecordingsCSV(filters),
    onSuccess: (blob) => {
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `recordings-export-${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Recordings exported successfully");
    },
    onError: (error: any) => {
      const message = error?.message ?? "Failed to export recordings";
      toast.error(message);
    },
  });
}

/**
 * Advanced search mutation
 */
export function useAdvancedSearchRecordings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (filters: RecordingFilters) => advancedSearchRecordings(filters),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
    },
    onError: (error: any) => {
      const message = error?.message ?? "Search failed";
      toast.error(message);
    },
  });
}

