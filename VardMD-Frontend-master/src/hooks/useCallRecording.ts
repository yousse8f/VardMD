import { useCallback, useRef, useState } from 'react';
import { finalizeRecordingUpload, uploadRecordingChunk, uploadSessionRecording } from '../lib/api/videoSessions';
import {
  createParticipantStream,
  getFileExtension,
  getSupportedMimeType,
  isMediaRecorderSupported,
  type CallType
} from '../utils/streamUtils';

export type RecordingType = 'patient' | 'doctor';

export interface UseCallRecordingOptions {
  onError?: (error: Error) => void;
  onRecordingComplete?: (blob: Blob, duration: number) => void;
  onUploadComplete?: () => void;
  autoUpload?: boolean;
  /** Upload chunks in real-time during the call (recommended for reliability) */
  streamingUpload?: boolean;
}

export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean
  isUploading: boolean;
  duration: number;
  error: string | null;
  uploadedChunks: number;
  totalChunks: number;
}

export function useCallRecording(options: UseCallRecordingOptions = {}) {
  const {
    onError,
    onRecordingComplete,
    onUploadComplete,
    autoUpload = true,
    streamingUpload = true, // Enable streaming by default for reliability
  } = options;

  // State
  const [state, setState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    isUploading: false,
    duration: 0,
    error: null,
    uploadedChunks: 0,
    totalChunks: 0,
  });

  // Refs for dual recordings
  const patientRecorderRef = useRef<MediaRecorder | null>(null);
  const doctorRecorderRef = useRef<MediaRecorder | null>(null);
  const patientChunksRef = useRef<Blob[]>([]);
  const doctorChunksRef = useRef<Blob[]>([]);
  const patientCleanupRef = useRef<(() => void) | null>(null);
  const doctorCleanupRef = useRef<(() => void) | null>(null);

  const videoSessionIdRef = useRef<string | null>(null);
  const callTypeRef = useRef<CallType>('video');
  const startTimeRef = useRef<number>(0);
  const durationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Streaming upload refs - separate for each recording
  const patientUploadIdRef = useRef<string>('');
  const doctorUploadIdRef = useRef<string>('');
  const patientChunkIndexRef = useRef<number>(0);
  const doctorChunkIndexRef = useRef<number>(0);
  const patientUploadedChunksRef = useRef<Set<number>>(new Set());
  const doctorUploadedChunksRef = useRef<Set<number>>(new Set());
  const patientPendingUploadsRef = useRef<Promise<void>[]>([]);
  const doctorPendingUploadsRef = useRef<Promise<void>[]>([]);
  const patientFailedChunksRef = useRef<Array<{ chunk: Blob; index: number; retries: number }>>([]);
  const doctorFailedChunksRef = useRef<Array<{ chunk: Blob; index: number; retries: number }>>([]);
  const mimeTypeRef = useRef<string>('');

  /**
   * Upload a chunk to the server in real-time with retry logic
   */
  const uploadChunk = useCallback(async (
    chunk: Blob,
    chunkIndex: number,
    recordingType: RecordingType,
    isLast: boolean = false,
    retryCount = 0
  ): Promise<boolean> => {
    if (!videoSessionIdRef.current) {
      console.warn('⚠️ No session ID for chunk upload');
      return false;
    }

    const uploadIdRef = recordingType === 'patient' ? patientUploadIdRef : doctorUploadIdRef;
    const uploadedChunksRef = recordingType === 'patient' ? patientUploadedChunksRef : doctorUploadedChunksRef;
    const failedChunksRef = recordingType === 'patient' ? patientFailedChunksRef : doctorFailedChunksRef;

    if (!uploadIdRef.current) {
      console.warn(`⚠️ No upload ID for ${recordingType} chunk upload`);
      return false;
    }

    const MAX_RETRIES = 3;
    const RETRY_DELAYS = [1000, 2000, 4000]; // Exponential backoff: 1s, 2s, 4s

    try {
      console.log(`📤 Uploading ${recordingType} chunk ${chunkIndex} (${chunk.size} bytes)${isLast ? ' [LAST]' : ''}${retryCount > 0 ? ` [retry ${retryCount}]` : ''}`);

      const extension = getFileExtension(mimeTypeRef.current);
      const fileName = `recording-${recordingType}-${videoSessionIdRef.current}-${Date.now()}.${extension}`;

      await uploadRecordingChunk(
        chunk,
        videoSessionIdRef.current,
        uploadIdRef.current,
        chunkIndex,
        -1, // We don't know total chunks yet in streaming mode
        fileName,
        mimeTypeRef.current,
        recordingType
      );

      uploadedChunksRef.current.add(chunkIndex);

      // Remove from failed chunks if it was there
      failedChunksRef.current = failedChunksRef.current.filter(fc => fc.index !== chunkIndex);

      setState(prev => ({
        ...prev,
        uploadedChunks: patientUploadedChunksRef.current.size + doctorUploadedChunksRef.current.size,
      }));

      console.log(`✅ ${recordingType} chunk ${chunkIndex} uploaded`);
      return true;
    } catch (error: any) {
      console.error(`❌ Failed to upload ${recordingType} chunk ${chunkIndex}${retryCount > 0 ? ` (retry ${retryCount})` : ''}:`, error);

      // Don't retry on client-side validation errors (4xx except 413, 429)
      if (error.status >= 400 && error.status < 500 && error.status !== 413 && error.status !== 429) {
        console.warn(`⚠️ ${recordingType} chunk ${chunkIndex} failed with client error, not retrying`);
        return false;
      }

      // Retry if we haven't exhausted retries
      if (retryCount < MAX_RETRIES) {
        const delay = RETRY_DELAYS[retryCount] || RETRY_DELAYS[RETRY_DELAYS.length - 1];
        console.log(`🔄 Retrying ${recordingType} chunk ${chunkIndex} upload in ${delay}ms...`);

        // Add to failed chunks queue for retry
        const existingFailed = failedChunksRef.current.find(fc => fc.index === chunkIndex);
        if (existingFailed) {
          existingFailed.retries = retryCount + 1;
        } else {
          failedChunksRef.current.push({ chunk, index: chunkIndex, retries: retryCount + 1 });
        }

        // Retry after delay
        setTimeout(async () => {
          await uploadChunk(chunk, chunkIndex, recordingType, isLast, retryCount + 1);
        }, delay);

        return false; // Return false for now, will be updated when retry succeeds
      }

      // All retries exhausted - add to failed chunks for later retry during finalization
      const existingFailed = failedChunksRef.current.find(fc => fc.index === chunkIndex);
      if (!existingFailed) {
        failedChunksRef.current.push({ chunk, index: chunkIndex, retries: MAX_RETRIES });
      }

      return false;
    }
  }, []);

  /**
   * Start recording for a specific participant type (patient or doctor)
   */
  const startRecording = useCallback(
    async (
      localStream: MediaStream | null,
      remoteStream: MediaStream | null,
      videoSessionId: string,
      callType: CallType = 'video',
      recordingType: RecordingType = 'patient'
    ): Promise<boolean> => {
      try {
        // Check if MediaRecorder is supported
        if (!isMediaRecorderSupported()) {
          const error = new Error('MediaRecorder is not supported in this browser');
          setState(prev => ({ ...prev, error: error.message }));
          onError?.(error);
          return false;
        }

        // Store session info (only on first recording)
        if (!videoSessionIdRef.current) {
          videoSessionIdRef.current = videoSessionId;
          callTypeRef.current = callType;
          startTimeRef.current = Date.now();
        }

        // Get refs for this recording type
        const recorderRef = recordingType === 'patient' ? patientRecorderRef : doctorRecorderRef;
        const chunksRef = recordingType === 'patient' ? patientChunksRef : doctorChunksRef;
        const cleanupRef = recordingType === 'patient' ? patientCleanupRef : doctorCleanupRef;
        const uploadIdRef = recordingType === 'patient' ? patientUploadIdRef : doctorUploadIdRef;
        const chunkIndexRef = recordingType === 'patient' ? patientChunkIndexRef : doctorChunkIndexRef;
        const uploadedChunksRef = recordingType === 'patient' ? patientUploadedChunksRef : doctorUploadedChunksRef;
        const pendingUploadsRef = recordingType === 'patient' ? patientPendingUploadsRef : doctorPendingUploadsRef;
        const failedChunksRef = recordingType === 'patient' ? patientFailedChunksRef : doctorFailedChunksRef;

        // Don't start if this recording type is already recording
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          console.warn(`⚠️ ${recordingType} recording is already in progress`);
          return false;
        }

        // Initialize upload ID for streaming uploads
        uploadIdRef.current = `upload-${recordingType}-${videoSessionId}-${Date.now()}`;
        chunkIndexRef.current = 0;
        uploadedChunksRef.current = new Set();
        pendingUploadsRef.current = [];
        failedChunksRef.current = [];

        // Create participant-specific stream
        // For now, assume localStream is patient and remoteStream is doctor
        // This will be correct on patient side; on doctor side, we'd need to swap
        // TODO: Determine user role from session context to correctly assign streams
        const useLocalForPatient = true; // Default assumption
        const { stream: participantStream, cleanup } = createParticipantStream(
          localStream,
          remoteStream,
          recordingType,
          callType,
          { width: 1280, height: 720, useLocalForPatient }
        );

        if (!participantStream) {
          const error = new Error(`Failed to create ${recordingType} stream for recording`);
          setState(prev => ({ ...prev, error: error.message }));
          onError?.(error);
          return false;
        }

        cleanupRef.current = cleanup;

        // Get supported MIME type (prioritize MP4)
        const mimeType = getSupportedMimeType(callType);
        if (!mimeTypeRef.current) {
          mimeTypeRef.current = mimeType;
        }

        // Create MediaRecorder with increased quality (5 Mbps for video)
        const recorder = new MediaRecorder(participantStream, {
          mimeType,
          videoBitsPerSecond: callType === 'video' ? 5000000 : undefined, // 5 Mbps for video
          audioBitsPerSecond: 128000, // 128 kbps for audio
        });

        chunksRef.current = [];

        // Handle data available - upload chunks in real-time
        recorder.ondataavailable = async (event) => {
          if (event.data && event.data.size > 0) {
            const currentIndex = chunkIndexRef.current;
            chunkIndexRef.current++;

            chunksRef.current.push(event.data);
            console.log(`📼 ${recordingType} recording chunk ${currentIndex + 1}: ${event.data.size} bytes`);

            setState(prev => ({
              ...prev,
              totalChunks: patientChunkIndexRef.current + doctorChunkIndexRef.current,
            }));

            // Upload chunk in real-time if streaming is enabled
            if (streamingUpload) {
              const uploadPromise = uploadChunk(event.data, currentIndex, recordingType).then(() => { });
              pendingUploadsRef.current.push(uploadPromise);
            }
          }
        };

        // Handle recording stop
        recorder.onstop = async () => {
          console.log(`⏹️ ${recordingType} recording stopped`);

          const duration = (Date.now() - startTimeRef.current) / 1000; // Duration in seconds

          // Create blob from chunks
          const blob = new Blob(chunksRef.current, { type: mimeType });
          console.log(`📼 ${recordingType} recording complete: ${blob.size} bytes, ${duration.toFixed(1)}s`);

          // Cleanup stream
          if (cleanupRef.current) {
            cleanupRef.current();
            cleanupRef.current = null;
          }

          // Check if both recordings are stopped
          const patientStopped = !patientRecorderRef.current || patientRecorderRef.current.state === 'inactive';
          const doctorStopped = !doctorRecorderRef.current || doctorRecorderRef.current.state === 'inactive';

          if (patientStopped && doctorStopped) {
            setState(prev => ({
              ...prev,
              isRecording: false,
              isPaused: false,
              duration: Math.round(duration),
            }));

            if (durationIntervalRef.current) {
              clearInterval(durationIntervalRef.current);
              durationIntervalRef.current = null;
            }
          }

          // Notify callback
          onRecordingComplete?.(blob, duration);

          // Auto upload if enabled
          if (autoUpload && videoSessionIdRef.current && blob.size > 0) {
            if (streamingUpload) {
              // Wait for pending chunk uploads and finalize
              await finalizeStreamingUpload(blob, duration, mimeType, recordingType);
            } else {
              // Traditional full upload
              await uploadRecording(blob, duration, mimeType, recordingType);
            }
          }
        };

        // Handle errors
        recorder.onerror = (event: any) => {
          console.error(`❌ ${recordingType} MediaRecorder error:`, event.error);
          const error = new Error(event.error?.message || `${recordingType} recording error`);
          setState(prev => ({ ...prev, error: error.message }));
          onError?.(error);
        };

        // Start recording
        recorderRef.current = recorder;

        // Record in 30-second chunks for streaming (larger chunks = fewer requests = more reliable)
        const chunkInterval = streamingUpload ? 30000 : 60000;
        recorder.start(chunkInterval);

        // Validate that recording actually started
        // Wait a short time to ensure MediaRecorder state is updated
        await new Promise(resolve => setTimeout(resolve, 100));

        if (recorder.state !== 'recording') {
          const error = new Error(`Failed to start ${recordingType} recording: MediaRecorder state is ${recorder.state}`);
          console.error('❌', error.message);
          setState(prev => ({ ...prev, error: error.message }));
          onError?.(error);

          // Cleanup
          if (cleanupRef.current) {
            cleanupRef.current();
            cleanupRef.current = null;
          }
          return false;
        }

        // Start duration timer (only once, when first recording starts)
        if (!durationIntervalRef.current) {
          durationIntervalRef.current = setInterval(() => {
            setState(prev => ({
              ...prev,
              duration: Math.round((Date.now() - startTimeRef.current) / 1000),
            }));
          }, 1000);
        }

        // Update state to indicate recording is active
        const patientActive = patientRecorderRef.current?.state === 'recording';
        const doctorActive = doctorRecorderRef.current?.state === 'recording';

        setState(prev => ({
          ...prev,
          isRecording: patientActive || doctorActive,
          isPaused: false,
          error: null,
        }));

        console.log(`🎬 ${recordingType} recording started (${callType}, ${mimeType}, streaming=${streamingUpload})`);
        return true;
      } catch (error: any) {
        console.error(`❌ Failed to start ${recordingType} recording:`, error);
        setState(prev => ({ ...prev, error: error.message }));
        onError?.(error);
        return false;
      }
    },
    [state.isRecording, onError, onRecordingComplete, autoUpload, streamingUpload, uploadChunk]
  );

  /**
   * Upload recording to server with retry logic (fallback for streaming failures)
   */
  const uploadRecording = useCallback(
    async (blob: Blob, duration: number, mimeType: string, recordingType: RecordingType, retryCount = 0): Promise<void> => {
      const MAX_RETRIES = 3;
      const RETRY_DELAY = 2000; // 2 seconds

      if (!videoSessionIdRef.current) {
        console.warn('⚠️ No video session ID for upload');
        return;
      }

      // Skip if blob is empty or very small (likely corrupted)
      if (blob.size < 1000) {
        console.warn(`⚠️ ${recordingType} recording blob too small, skipping upload`);
        return;
      }

      setState(prev => ({ ...prev, isUploading: true }));

      try {
        const extension = getFileExtension(mimeType);
        const fileName = `recording-${recordingType}-${videoSessionIdRef.current}-${Date.now()}.${extension}`;

        console.log(`📤 Uploading full ${recordingType} recording: ${fileName} (${blob.size} bytes)${retryCount > 0 ? ` (retry ${retryCount})` : ''}`);

        await uploadSessionRecording(blob, videoSessionIdRef.current, fileName, duration, recordingType);

        console.log(`✅ ${recordingType} recording uploaded successfully`);
        setState(prev => ({ ...prev, isUploading: false }));
        onUploadComplete?.();
      } catch (error: any) {
        console.error(`❌ Failed to upload ${recordingType} recording (attempt ${retryCount + 1}/${MAX_RETRIES}):`, error);

        // Retry if we haven't exhausted retries
        if (retryCount < MAX_RETRIES - 1) {
          console.log(`🔄 Retrying ${recordingType} upload in ${RETRY_DELAY / 1000}s...`);
          setTimeout(() => {
            uploadRecording(blob, duration, mimeType, recordingType, retryCount + 1);
          }, RETRY_DELAY);
          return;
        }

        // All retries exhausted
        setState(prev => ({
          ...prev,
          isUploading: false,
          error: error.message || `Failed to upload ${recordingType} recording after retries`,
        }));
        // Don't call onError to avoid disturbing the user - recording is not critical
        console.error(`❌ ${recordingType} recording upload failed after all retries`);
      }
    },
    [onUploadComplete]
  );

  /**
   * Retry failed chunks before finalization
   */
  const retryFailedChunks = useCallback(async (recordingType: RecordingType): Promise<number> => {
    const failedChunksRef = recordingType === 'patient' ? patientFailedChunksRef : doctorFailedChunksRef;

    if (failedChunksRef.current.length === 0) {
      return 0;
    }

    console.log(`🔄 Retrying ${failedChunksRef.current.length} failed ${recordingType} chunks...`);
    const retryPromises = failedChunksRef.current.map(async (failedChunk) => {
      const success = await uploadChunk(failedChunk.chunk, failedChunk.index, recordingType, false, failedChunk.retries);
      return success;
    });

    const results = await Promise.allSettled(retryPromises);
    const successful = results.filter(r => r.status === 'fulfilled' && r.value === true).length;

    console.log(`✅ Retried ${successful}/${failedChunksRef.current.length} failed ${recordingType} chunks`);
    return successful;
  }, [uploadChunk]);

  /**
   * Finalize streaming upload - wait for pending uploads and finalize on server
   */
  const finalizeStreamingUpload = useCallback(
    async (blob: Blob, duration: number, mimeType: string, recordingType: RecordingType): Promise<void> => {
      const uploadIdRef = recordingType === 'patient' ? patientUploadIdRef : doctorUploadIdRef;
      const pendingUploadsRef = recordingType === 'patient' ? patientPendingUploadsRef : doctorPendingUploadsRef;
      const failedChunksRef = recordingType === 'patient' ? patientFailedChunksRef : doctorFailedChunksRef;
      const uploadedChunksRef = recordingType === 'patient' ? patientUploadedChunksRef : doctorUploadedChunksRef;
      const chunksRef = recordingType === 'patient' ? patientChunksRef : doctorChunksRef;

      if (!videoSessionIdRef.current || !uploadIdRef.current) {
        console.warn(`⚠️ No video session ID or upload ID for ${recordingType} finalization`);
        // Fall back to full upload
        await uploadRecording(blob, duration, mimeType, recordingType);
        return;
      }

      setState(prev => ({ ...prev, isUploading: true }));

      try {
        // Wait for all pending chunk uploads to complete
        console.log(`⏳ Waiting for ${pendingUploadsRef.current.length} pending ${recordingType} chunk uploads...`);
        await Promise.allSettled(pendingUploadsRef.current);

        // Retry failed chunks before finalizing
        if (failedChunksRef.current.length > 0) {
          const retriedCount = await retryFailedChunks(recordingType);
          console.log(`📊 Retried ${retriedCount} failed ${recordingType} chunks`);
        }

        const successfulChunks = uploadedChunksRef.current.size;
        const totalChunks = chunksRef.current.length;

        console.log(`📊 ${recordingType} chunks uploaded: ${successfulChunks}/${totalChunks}`);

        // If most chunks uploaded successfully, finalize on server
        if (successfulChunks >= totalChunks * 0.5) { // At least 50% success
          console.log(`📦 Finalizing ${recordingType} recording on server...`);

          const extension = getFileExtension(mimeType);
          const fileName = `recording-${recordingType}-${videoSessionIdRef.current}-${Date.now()}.${extension}`;

          await finalizeRecordingUpload(
            videoSessionIdRef.current,
            uploadIdRef.current,
            Math.round(duration),
            fileName,
            recordingType
          );

          console.log(`✅ ${recordingType} recording finalized successfully`);
          setState(prev => ({ ...prev, isUploading: false }));
          onUploadComplete?.();
        } else {
          // Not enough chunks uploaded, fall back to full upload
          console.log(`⚠️ Not enough ${recordingType} chunks uploaded, falling back to full upload...`);
          await uploadRecording(blob, duration, mimeType, recordingType);
        }
      } catch (error: any) {
        console.error(`❌ ${recordingType} finalization failed, falling back to full upload:`, error);
        // Fall back to traditional upload
        await uploadRecording(blob, duration, mimeType, recordingType);
      }
    },
    [onUploadComplete, retryFailedChunks, uploadRecording]
  );

  /**
   * Stop recording - Safe to call multiple times, stops both patient and doctor recordings
   */
  const stopRecording = useCallback((): void => {
    try {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
        durationIntervalRef.current = null;
      }

      // Stop patient recording
      if (patientRecorderRef.current) {
        try {
          if (patientRecorderRef.current.state !== 'inactive') {
            patientRecorderRef.current.stop();
            console.log('⏹️ Stopping patient recording...');
          }
        } catch (error) {
          console.error('❌ Error stopping patient MediaRecorder:', error);
        }
      }

      // Stop doctor recording
      if (doctorRecorderRef.current) {
        try {
          if (doctorRecorderRef.current.state !== 'inactive') {
            doctorRecorderRef.current.stop();
            console.log('⏹️ Stopping doctor recording...');
          }
        } catch (error) {
          console.error('❌ Error stopping doctor MediaRecorder:', error);
        }
      }

      // Reset state
      setState(prev => ({
        ...prev,
        isRecording: false,
        isPaused: false,
      }));
    } catch (error) {
      console.error('❌ Error in stopRecording:', error);
    }
  }, []);

  /**
   * Pause recording - pauses both patient and doctor recordings
   */
  const pauseRecording = useCallback((): void => {
    if (state.isRecording && !state.isPaused) {
      try {
        if (patientRecorderRef.current && patientRecorderRef.current.state === 'recording') {
          patientRecorderRef.current.pause();
        }
        if (doctorRecorderRef.current && doctorRecorderRef.current.state === 'recording') {
          doctorRecorderRef.current.pause();
        }
        setState(prev => ({ ...prev, isPaused: true }));
        console.log('⏸️ Recordings paused');
      } catch (error) {
        console.error('❌ Error pausing recordings:', error);
      }
    }
  }, [state.isRecording, state.isPaused]);

  /**
   * Resume recording - resumes both patient and doctor recordings
   */
  const resumeRecording = useCallback((): void => {
    if (state.isRecording && state.isPaused) {
      try {
        if (patientRecorderRef.current && patientRecorderRef.current.state === 'paused') {
          patientRecorderRef.current.resume();
        }
        if (doctorRecorderRef.current && doctorRecorderRef.current.state === 'paused') {
          doctorRecorderRef.current.resume();
        }
        setState(prev => ({ ...prev, isPaused: false }));
        console.log('▶️ Recordings resumed');
      } catch (error) {
        console.error('❌ Error resuming recordings:', error);
      }
    }
  }, [state.isRecording, state.isPaused]);

  /**
   * Cleanup - cleans up both patient and doctor recordings
   */
  const cleanup = useCallback((): void => {
    stopRecording();

    // Cleanup patient recording
    if (patientCleanupRef.current) {
      patientCleanupRef.current();
      patientCleanupRef.current = null;
    }

    // Cleanup doctor recording
    if (doctorCleanupRef.current) {
      doctorCleanupRef.current();
      doctorCleanupRef.current = null;
    }

    // Reset all refs
    patientRecorderRef.current = null;
    doctorRecorderRef.current = null;
    patientChunksRef.current = [];
    doctorChunksRef.current = [];
    videoSessionIdRef.current = null;

    patientUploadIdRef.current = '';
    doctorUploadIdRef.current = '';
    patientChunkIndexRef.current = 0;
    doctorChunkIndexRef.current = 0;
    patientUploadedChunksRef.current = new Set();
    doctorUploadedChunksRef.current = new Set();
    patientPendingUploadsRef.current = [];
    doctorPendingUploadsRef.current = [];
    patientFailedChunksRef.current = [];
    doctorFailedChunksRef.current = [];
    mimeTypeRef.current = '';

    setState({
      isRecording: false,
      isPaused: false,
      isUploading: false,
      duration: 0,
      error: null,
      uploadedChunks: 0,
      totalChunks: 0,
    });
  }, [stopRecording]);

  return {
    ...state,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    cleanup,
  };
}

export default useCallRecording;
