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
    streamingUpload = true, // ✅ Use chunked streaming upload to avoid 413 errors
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
  const patientFailedChunksRef = useRef<Array<{ chunk: Blob; index: number; retries: number; lastError?: string }>>([]);
  const doctorFailedChunksRef = useRef<Array<{ chunk: Blob; index: number; retries: number; lastError?: string }>>([]);
  const patientFallbackUploadAttempted = useRef<boolean>(false);
  const doctorFallbackUploadAttempted = useRef<boolean>(false);
  const mimeTypeRef = useRef<string>('');
  const uploadErrorsRef = useRef<Array<{ type: RecordingType; index: number; error: string; timestamp: number }>>([]);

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
      console.log(`📤 Uploading ${recordingType} chunk ${chunkIndex} (${chunk.size} bytes)${isLast ? ' [LAST]' : ''}${retryCount > 0 ? ` [retry ${retryCount}/${MAX_RETRIES}]` : ''}`);
      // ✅ STEP 1: Validate chunk before upload
      if (!chunk || chunk.size === 0) {
        throw new Error('Invalid chunk: empty or null');
      }

      const extension = getFileExtension(mimeTypeRef.current);
      const fileName = `recording-${recordingType}-${videoSessionIdRef.current}-${Date.now()}.${extension}`;

      // ✅ STEP 4: Wrap upload in try-catch with detailed error logging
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

      console.log(`✅ ${recordingType} chunk ${chunkIndex} uploaded successfully`);
      return true;
    } catch (error: any) {
      // ✅ STEP 4: Comprehensive error logging
      const errorMessage = error?.message || error?.toString() || 'Unknown error';
      console.error(`❌ Failed to upload ${recordingType} chunk ${chunkIndex}${retryCount > 0 ? ` (retry ${retryCount}/${MAX_RETRIES})` : ''}:`, {
        error: errorMessage,
        status: error?.status,
        chunkSize: chunk.size,
        timestamp: new Date().toISOString()
      });

      // Log to error tracking array
      uploadErrorsRef.current.push({
        type: recordingType,
        index: chunkIndex,
        error: errorMessage,
        timestamp: Date.now()
      });

      // Don't retry on client-side validation errors (4xx except 413, 429)
      if (error.status >= 400 && error.status < 500 && error.status !== 413 && error.status !== 429) {
        console.warn(`⚠️ ${recordingType} chunk ${chunkIndex} failed with client error (${error.status}), not retrying`);
        // Add to failed chunks with error info
        failedChunksRef.current.push({ 
          chunk, 
          index: chunkIndex, 
          retries: MAX_RETRIES,
          lastError: errorMessage
        });
        return false;
      }

      // ✅ STEP 4: Retry with exponential backoff
      if (retryCount < MAX_RETRIES) {
        const delay = RETRY_DELAYS[retryCount] || RETRY_DELAYS[RETRY_DELAYS.length - 1];
        console.log(`🔄 Retrying ${recordingType} chunk ${chunkIndex} upload in ${delay}ms... (attempt ${retryCount + 1}/${MAX_RETRIES})`);

        // Add to failed chunks queue for retry
        const existingFailed = failedChunksRef.current.find(fc => fc.index === chunkIndex);
        if (existingFailed) {
          existingFailed.retries = retryCount + 1;
          existingFailed.lastError = errorMessage;
        } else {
          failedChunksRef.current.push({ 
            chunk, 
            index: chunkIndex, 
            retries: retryCount + 1,
            lastError: errorMessage
          });
        }

        // ✅ Use Promise-based delay for better async handling
        await new Promise(resolve => setTimeout(resolve, delay));
        return await uploadChunk(chunk, chunkIndex, recordingType, isLast, retryCount + 1);
      }

      // All retries exhausted - add to failed chunks for later retry during finalization
      console.error(`❌ ${recordingType} chunk ${chunkIndex} failed after ${MAX_RETRIES} retries. Will retry during finalization.`);
      const existingFailed = failedChunksRef.current.find(fc => fc.index === chunkIndex);
      if (!existingFailed) {
        failedChunksRef.current.push({ 
          chunk, 
          index: chunkIndex, 
          retries: MAX_RETRIES,
          lastError: errorMessage
        });
      }

      return false;
    }
  }, []);

  /**
   * Start recording for a specific participant type (patient or doctor)
   */
  const startRecording = useCallback(
    async (
      localStream: MediaStream,
      remoteStream: MediaStream,
      videoSessionId: string,
      callType: CallType = 'video',
      recordingType: RecordingType = 'patient'
    ): Promise<boolean> => {
      try {
        // Reset fallback upload flags for new recording session
        patientFallbackUploadAttempted.current = false;
        doctorFallbackUploadAttempted.current = false;

        // Validate inputs
        if (!localStream || !remoteStream) {
          throw new Error('Both local and remote streams are required for recording');
        }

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

        // Create MediaRecorder with optimized quality (2.5 Mbps for video)
        // 2.5 Mbps × 5s = ~1.5MB per chunk (safe under 50MB limit with overhead)
        const recorder = new MediaRecorder(participantStream, {
          mimeType,
          videoBitsPerSecond: callType === 'video' ? 2500000 : undefined, // 2.5 Mbps for video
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

          // ✅ STEP 2: Wait for recording to complete and collect all chunks
          console.log(`📊 Collecting ${chunksRef.current.length} ${recordingType} chunks...`);
          
          // Create blob from all collected chunks
          const blob = new Blob(chunksRef.current, { type: mimeType });
          console.log(`📼 ${recordingType} recording complete: ${blob.size} bytes, ${duration.toFixed(1)}s, ${chunksRef.current.length} chunks`);

          // Validate blob
          if (blob.size === 0) {
            console.error(`❌ ${recordingType} recording blob is empty!`);
            setState(prev => ({ ...prev, error: `${recordingType} recording failed: empty blob` }));
            return;
          }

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

          // ✅ STEP 2: Auto upload if enabled - wait for finalization
          if (autoUpload && videoSessionIdRef.current && blob.size > 0) {
            console.log(`🚀 Starting upload for ${recordingType} recording...`);
            if (streamingUpload) {
              // Wait for pending chunk uploads and finalize
              await finalizeStreamingUpload(blob, duration, mimeType, recordingType);
            } else {
              // Traditional full upload
              await uploadRecording(blob, duration, mimeType, recordingType);
            }
          } else {
            console.warn(`⚠️ Auto upload disabled or invalid session for ${recordingType}`);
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

// Record in 10-second chunks for streaming (balanced size to avoid 413 errors)
        // 10 seconds at 2.5 Mbps video = ~3MB per chunk (well under 50MB server limit)
        // This provides better balance between upload frequency and chunk size
        const chunkInterval = streamingUpload ? 10000 : 60000;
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
      const UPLOAD_TIMEOUT = 300000; // ✅ 5 minutes timeout for large files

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

        // ✅ SAFETY FIX: Add timeout to upload to prevent hanging
        const uploadPromise = uploadSessionRecording(blob, videoSessionIdRef.current, fileName, duration, recordingType);
        const timeoutPromise = new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Upload timeout after 60 seconds')), UPLOAD_TIMEOUT)
        );
        
        await Promise.race([uploadPromise, timeoutPromise]);

        console.log(`✅ ${recordingType} recording uploaded successfully`);
        setState(prev => ({ ...prev, isUploading: false, error: null }));
        onUploadComplete?.();
        
        // ✅ UI FEEDBACK: Show success message to user
        console.log(`✅ Recording saved successfully: ${recordingType}`);
        // Note: Toast notifications handled by calling component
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
        const errorMsg = `Failed to upload ${recordingType} recording after ${MAX_RETRIES} retries`;
        setState(prev => ({
          ...prev,
          isUploading: false,
          error: errorMsg,
        }));
        
        // ✅ UI FEEDBACK: Explicit failure logging for user notification
        console.error(`❌ RECORDING UPLOAD FAILED: ${recordingType} - ${errorMsg}`);
        console.error(`❌ Recording data exists but could not be uploaded. Size: ${blob.size} bytes`);
        // Note: Error notifications handled by calling component via state.error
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
   * ✅ STEP 2 & 3: Proper finalization with fallback mechanism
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
        // ✅ STEP 3: Fall back to full upload
        console.log(`🔄 Falling back to full upload for ${recordingType}...`);
        await uploadRecording(blob, duration, mimeType, recordingType);
        return;
      }

      setState(prev => ({ ...prev, isUploading: true }));

      try {
        // ✅ STEP 2: Wait for all pending chunk uploads to complete
        console.log(`⏳ Waiting for ${pendingUploadsRef.current.length} pending ${recordingType} chunk uploads...`);
        const pendingResults = await Promise.allSettled(pendingUploadsRef.current);
        const pendingFailed = pendingResults.filter(r => r.status === 'rejected').length;
        console.log(`📊 Pending uploads completed: ${pendingResults.length - pendingFailed}/${pendingResults.length} successful`);

        // ✅ STEP 1 & 4: Retry failed chunks before finalizing
        if (failedChunksRef.current.length > 0) {
          console.log(`🔄 Retrying ${failedChunksRef.current.length} failed ${recordingType} chunks before finalization...`);
          const retriedCount = await retryFailedChunks(recordingType);
          console.log(`📊 Retry results: ${retriedCount}/${failedChunksRef.current.length} chunks recovered`);
        }

        const successfulChunks = uploadedChunksRef.current.size;
        const totalChunks = chunksRef.current.length;
        const successRate = totalChunks > 0 ? (successfulChunks / totalChunks) * 100 : 0;

        console.log(`📊 ${recordingType} upload summary:`);
        console.log(`   - Total chunks: ${totalChunks}`);
        console.log(`   - Uploaded: ${successfulChunks}`);
        console.log(`   - Failed: ${totalChunks - successfulChunks}`);
        console.log(`   - Success rate: ${successRate.toFixed(1)}%`);

        // ✅ STEP 3: If most chunks uploaded successfully (>50%), finalize on server
        if (successfulChunks >= totalChunks * 0.5) {
          console.log(`✅ Success rate above 50%, finalizing ${recordingType} recording on server...`);

          const extension = getFileExtension(mimeType);
          const fileName = `recording-${recordingType}-${videoSessionIdRef.current}-${Date.now()}.${extension}`;

          try {
            await finalizeRecordingUpload(
              videoSessionIdRef.current,
              uploadIdRef.current,
              Math.round(duration),
              fileName,
              recordingType
            );

            console.log(`✅ ${recordingType} recording finalized successfully on server`);
            setState(prev => ({ ...prev, isUploading: false }));
            
            // ✅ STEP 5: Cleanup resources after successful upload
            await cleanupRecordingResources(recordingType);
            
            onUploadComplete?.();
          } catch (finalizeError: any) {
            console.error(`❌ Server finalization failed for ${recordingType}:`, finalizeError);
            // ✅ STEP 3: Fallback to full upload if finalization fails (only if not already attempted)
            if (!patientFallbackUploadAttempted.current && recordingType === 'patient') {
              console.log(`🔄 Falling back to full upload after finalization failure...`);
              patientFallbackUploadAttempted.current = true;
              await uploadRecording(blob, duration, mimeType, recordingType);
            } else if (!doctorFallbackUploadAttempted.current && recordingType === 'doctor') {
              console.log(`🔄 Falling back to full upload after finalization failure...`);
              doctorFallbackUploadAttempted.current = true;
              await uploadRecording(blob, duration, mimeType, recordingType);
            } else {
              console.log(`⚠️ Fallback upload already attempted for ${recordingType}, skipping...`);
            }
          }
        } else {
          // ✅ STEP 3: Not enough chunks uploaded (<50%), fall back to full upload (only if not already attempted)
          if (recordingType === 'patient' && !patientFallbackUploadAttempted.current) {
            console.log(`⚠️ Success rate below 50% (${successRate.toFixed(1)}%), falling back to full upload...`);
            patientFallbackUploadAttempted.current = true;
            await uploadRecording(blob, duration, mimeType, recordingType);
          } else if (recordingType === 'doctor' && !doctorFallbackUploadAttempted.current) {
            console.log(`⚠️ Success rate below 50% (${successRate.toFixed(1)}%), falling back to full upload...`);
            doctorFallbackUploadAttempted.current = true;
            await uploadRecording(blob, duration, mimeType, recordingType);
          } else {
            console.log(`⚠️ Fallback upload already attempted for ${recordingType}, skipping...`);
          }
        }
      } catch (error: any) {
        console.error(`❌ ${recordingType} finalization process failed:`, error);
        // ✅ STEP 3: Fall back to traditional upload on any error (only if not already attempted)
        if (recordingType === 'patient' && !patientFallbackUploadAttempted.current) {
          console.log(`🔄 Falling back to full upload due to error...`);
          patientFallbackUploadAttempted.current = true;
          await uploadRecording(blob, duration, mimeType, recordingType);
        } else if (recordingType === 'doctor' && !doctorFallbackUploadAttempted.current) {
          console.log(`🔄 Falling back to full upload due to error...`);
          doctorFallbackUploadAttempted.current = true;
          await uploadRecording(blob, duration, mimeType, recordingType);
        } else {
          console.log(`⚠️ Fallback upload already attempted for ${recordingType}, skipping...`);
        }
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
   * ✅ STEP 5: Cleanup recording resources for a specific recording type
   * Frees memory and clears all references after successful upload
   */
  const cleanupRecordingResources = useCallback(async (recordingType: RecordingType): Promise<void> => {
    console.log(`🧹 Cleaning up ${recordingType} recording resources...`);

    const chunksRef = recordingType === 'patient' ? patientChunksRef : doctorChunksRef;
    const uploadIdRef = recordingType === 'patient' ? patientUploadIdRef : doctorUploadIdRef;
    const chunkIndexRef = recordingType === 'patient' ? patientChunkIndexRef : doctorChunkIndexRef;
    const uploadedChunksRef = recordingType === 'patient' ? patientUploadedChunksRef : doctorUploadedChunksRef;
    const pendingUploadsRef = recordingType === 'patient' ? patientPendingUploadsRef : doctorPendingUploadsRef;
    const failedChunksRef = recordingType === 'patient' ? patientFailedChunksRef : doctorFailedChunksRef;

    try {
      // Clear chunks array (free memory)
      const chunkCount = chunksRef.current.length;
      chunksRef.current = [];
      console.log(`   ✅ Cleared ${chunkCount} ${recordingType} chunks from memory`);

      // Clear upload tracking
      uploadIdRef.current = '';
      chunkIndexRef.current = 0;
      uploadedChunksRef.current.clear();
      pendingUploadsRef.current = [];
      
      // Clear failed chunks
      const failedCount = failedChunksRef.current.length;
      failedChunksRef.current = [];
      if (failedCount > 0) {
        console.log(`   ✅ Cleared ${failedCount} failed ${recordingType} chunks`);
      }

      // Clear error logs for this recording type
      uploadErrorsRef.current = uploadErrorsRef.current.filter(e => e.type !== recordingType);

      console.log(`✅ ${recordingType} recording resources cleaned up successfully`);
    } catch (error) {
      console.error(`❌ Error cleaning up ${recordingType} resources:`, error);
    }
  }, []);

  /**
   * Cleanup - cleans up both patient and doctor recordings
   * ✅ STEP 5: Enhanced cleanup with comprehensive resource management
   */
  const cleanup = useCallback((): void => {
    console.log('🧹 Starting full cleanup of all recording resources...');
    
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
    uploadErrorsRef.current = [];

    setState({
      isRecording: false,
      isPaused: false,
      isUploading: false,
      duration: 0,
      error: null,
      uploadedChunks: 0,
      totalChunks: 0,
    });

    console.log('✅ Full cleanup completed');
  }, [stopRecording]);

  return {
    ...state,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    cleanup,
    // Expose error logs for debugging
    getUploadErrors: () => uploadErrorsRef.current,
  };
}

export default useCallRecording;
