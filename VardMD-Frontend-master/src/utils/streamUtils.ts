/**
 * Stream utilities for combining audio/video streams for recording
 */

export type CallType = 'video' | 'audio';

/**
 * Get the supported MIME type for MediaRecorder
 * Different browsers support different codecs
 */
export function getSupportedMimeType(callType: CallType): string {
  // WebM is the only format browsers support for MediaRecorder
  // MP4 recording is not supported in browsers
  const videoTypes = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=h264,opus',
    'video/webm',
  ];

  const audioTypes = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
  ];

  const types = callType === 'video' ? videoTypes : audioTypes;

  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) {
      console.log(`📹 Using MIME type: ${type}`);
      return type;
    }
  }

  // Fallback to default
  console.warn('⚠️ No supported MIME type found, using browser default');
  return callType === 'video' ? 'video/webm' : 'audio/webm';
}

/**
 * Get the file extension based on MIME type
 */
export function getFileExtension(mimeType: string): string {
  if (mimeType.includes('ogg')) return 'ogg';
  // Default to webm for video/audio recordings
  return 'webm';
}

/**
 * Combine local and remote audio streams into a single stream for recording
 * This is useful for audio-only calls
 */
export function combineAudioStreams(
  localStream: MediaStream | null,
  remoteStream: MediaStream | null
): MediaStream | null {
  try {
    const audioContext = new AudioContext();
    const destination = audioContext.createMediaStreamDestination();

    // Add local audio tracks
    if (localStream) {
      const localAudioTracks = localStream.getAudioTracks();
      if (localAudioTracks.length > 0) {
        const localSource = audioContext.createMediaStreamSource(
          new MediaStream(localAudioTracks)
        );
        localSource.connect(destination);
        console.log('🎤 Local audio added to combined stream');
      }
    }

    // Add remote audio tracks
    if (remoteStream) {
      const remoteAudioTracks = remoteStream.getAudioTracks();
      if (remoteAudioTracks.length > 0) {
        const remoteSource = audioContext.createMediaStreamSource(
          new MediaStream(remoteAudioTracks)
        );
        remoteSource.connect(destination);
        console.log('🔊 Remote audio added to combined stream');
      }
    }

    return destination.stream;
  } catch (error) {
    console.error('❌ Failed to combine audio streams:', error);
    return null;
  }
}

/**
 * Create a participant-specific stream for recording
 * Patient recording: Patient's video + both audio tracks
 * Doctor recording: Doctor's video + both audio tracks
 * 
 * @param localStream - The local user's stream (patient if on patient side, doctor if on doctor side)
 * @param remoteStream - The remote user's stream (doctor if on patient side, patient if on doctor side)
 * @param participantType - 'patient' or 'doctor' - which participant's video to record
 * @param callType - 'video' or 'audio'
 * @param options - Options including width, height
 */
export function createParticipantStream(
  localStream: MediaStream | null,
  remoteStream: MediaStream | null,
  participantType: 'patient' | 'doctor',
  callType: CallType,
  options: {
    width?: number;
    height?: number;
    useLocalForPatient?: boolean; // If true, use localStream for patient video; if false, use remoteStream
  } = {}
): { stream: MediaStream | null; cleanup: () => void } {
  const { width = 1280, height = 720, useLocalForPatient = true } = options;

  try {
    // Create combined audio stream (both participants' audio)
    const combinedAudioStream = combineAudioStreams(localStream, remoteStream);

    if (callType === 'audio') {
      // For audio-only calls, just return the combined audio
      return {
        stream: combinedAudioStream,
        cleanup: () => {
          if (combinedAudioStream) {
            combinedAudioStream.getTracks().forEach(track => track.stop());
          }
        },
      };
    }

    // For video calls, create a stream with participant's video + both audio tracks
    const participantStream = new MediaStream();

    // Determine which video stream to use based on participant type
    // If useLocalForPatient is true: patient = localStream, doctor = remoteStream
    // If useLocalForPatient is false: patient = remoteStream, doctor = localStream
    const videoStream = participantType === 'patient'
      ? (options.useLocalForPatient !== false ? localStream : remoteStream)
      : (options.useLocalForPatient !== false ? remoteStream : localStream);

    // ✅ DIRECT STREAM (High Quality): Add video tracks directly without Canvas re-encoding
    if (videoStream) {
      videoStream.getVideoTracks().forEach(track => {
        // Clone the track so we don't interfere with the live call
        participantStream.addTrack(track.clone());
      });
    }

    // Add combined audio tracks
    if (combinedAudioStream) {
      combinedAudioStream.getAudioTracks().forEach(track => {
        participantStream.addTrack(track);
      });
    }

    const cleanup = () => {
      participantStream.getTracks().forEach(track => track.stop());
    };

    return { stream: participantStream, cleanup };

  } catch (error) {
    console.error('❌ Failed to create participant stream:', error);
    return { stream: null, cleanup: () => { } };
  }
}

/**
 * Combine local and remote video/audio streams using Canvas API
 * This creates a side-by-side view for video calls
 */
export function combineVideoStreams(
  localStream: MediaStream | null,
  remoteStream: MediaStream | null,
  options: {
    width?: number;
    height?: number;
    layout?: 'side-by-side' | 'pip' | 'remote-only' | 'participant-only';
  } = {}
): { stream: MediaStream | null; cleanup: () => void } {
  const { width = 1280, height = 720, layout = 'side-by-side' } = options;

  try {
    // Create canvas for video compositing
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      console.error('❌ Failed to get canvas context');
      return { stream: null, cleanup: () => { } };
    }

    // Create video elements for local and remote streams
    const localVideo = document.createElement('video');
    localVideo.autoplay = true;
    localVideo.muted = true; // Mute local to avoid feedback
    localVideo.playsInline = true;

    const remoteVideo = document.createElement('video');
    remoteVideo.autoplay = true;
    remoteVideo.playsInline = true;

    if (localStream) {
      localVideo.srcObject = localStream;
      localVideo.play().catch(() => { });
    }

    if (remoteStream) {
      remoteVideo.srcObject = remoteStream;
      remoteVideo.play().catch(() => { });
    }

    let animationFrameId: number;
    let isRunning = true;

    // Draw frames to canvas
    const drawFrame = () => {
      if (!isRunning) return;

      // Clear canvas with dark background
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, width, height);

      if (layout === 'side-by-side') {
        // Side by side layout
        const halfWidth = width / 2;

        // Draw remote video on left
        if (remoteStream && remoteVideo.readyState >= 2) {
          ctx.drawImage(remoteVideo, 0, 0, halfWidth, height);
        } else {
          // Placeholder for remote
          ctx.fillStyle = '#2a2a2a';
          ctx.fillRect(0, 0, halfWidth, height);
          ctx.fillStyle = '#666';
          ctx.font = '24px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Remote User', halfWidth / 2, height / 2);
        }

        // Draw local video on right
        if (localStream && localVideo.readyState >= 2) {
          ctx.drawImage(localVideo, halfWidth, 0, halfWidth, height);
        } else {
          // Placeholder for local
          ctx.fillStyle = '#2a2a2a';
          ctx.fillRect(halfWidth, 0, halfWidth, height);
          ctx.fillStyle = '#666';
          ctx.font = '24px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('You', halfWidth + halfWidth / 2, height / 2);
        }
      } else if (layout === 'pip') {
        // Picture-in-picture layout
        // Remote video fullscreen
        if (remoteStream && remoteVideo.readyState >= 2) {
          ctx.drawImage(remoteVideo, 0, 0, width, height);
        }

        // Local video in corner (small)
        const pipWidth = width / 4;
        const pipHeight = height / 4;
        const pipX = width - pipWidth - 20;
        const pipY = height - pipHeight - 20;

        // Border for PIP
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(pipX - 2, pipY - 2, pipWidth + 4, pipHeight + 4);

        if (localStream && localVideo.readyState >= 2) {
          ctx.drawImage(localVideo, pipX, pipY, pipWidth, pipHeight);
        }
      } else if (layout === 'remote-only') {
        // Only show remote video
        if (remoteStream && remoteVideo.readyState >= 2) {
          ctx.drawImage(remoteVideo, 0, 0, width, height);
        }
      } else if (layout === 'participant-only') {
        // Show only local video (for participant-specific recordings)
        if (localStream && localVideo.readyState >= 2) {
          ctx.drawImage(localVideo, 0, 0, width, height);
        } else {
          // Placeholder
          ctx.fillStyle = '#2a2a2a';
          ctx.fillRect(0, 0, width, height);
          ctx.fillStyle = '#666';
          ctx.font = '24px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Local User', width / 2, height / 2);
        }
      }

      animationFrameId = requestAnimationFrame(drawFrame);
    };

    // Start drawing
    drawFrame();

    // Capture canvas stream
    const canvasStream = canvas.captureStream(30); // 30 FPS

    // Combine canvas video with mixed audio
    const combinedAudioStream = combineAudioStreams(localStream, remoteStream);

    // Create final stream with both video and audio
    const combinedStream = new MediaStream();

    // Add video tracks from canvas
    canvasStream.getVideoTracks().forEach(track => {
      combinedStream.addTrack(track);
    });

    // Add audio tracks from combined audio
    if (combinedAudioStream) {
      combinedAudioStream.getAudioTracks().forEach(track => {
        combinedStream.addTrack(track);
      });
    }

    console.log('🎬 Combined stream created:', {
      videoTracks: combinedStream.getVideoTracks().length,
      audioTracks: combinedStream.getAudioTracks().length,
    });

    // Cleanup function
    const cleanup = () => {
      isRunning = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      localVideo.srcObject = null;
      remoteVideo.srcObject = null;
      combinedStream.getTracks().forEach(track => track.stop());
      console.log('🧹 Combined stream cleanup complete');
    };

    return { stream: combinedStream, cleanup };
  } catch (error) {
    console.error('❌ Failed to combine video streams:', error);
    return { stream: null, cleanup: () => { } };
  }
}

/**
 * Main function to combine streams based on call type
 */
export function combineStreams(
  localStream: MediaStream | null,
  remoteStream: MediaStream | null,
  callType: CallType,
  options?: {
    width?: number;
    height?: number;
    layout?: 'side-by-side' | 'pip' | 'remote-only' | 'participant-only';
  }
): { stream: MediaStream | null; cleanup: () => void } {
  if (callType === 'audio') {
    const audioStream = combineAudioStreams(localStream, remoteStream);
    return {
      stream: audioStream,
      cleanup: () => {
        if (audioStream) {
          audioStream.getTracks().forEach(track => track.stop());
        }
      },
    };
  }

  return combineVideoStreams(localStream, remoteStream, options);
}

/**
 * Check if MediaRecorder is supported
 */
export function isMediaRecorderSupported(): boolean {
  return typeof MediaRecorder !== 'undefined';
}

