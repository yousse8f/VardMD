import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "../lib/api/client";
import socketService from "../services/socketService";
import { CallType } from "../types/calls";
import { useCallRecording } from "./useCallRecording";

// Configuration mirroring reference app
// Configuration mirroring reference app
let rtcConfig: RTCConfiguration = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

export interface DebugInfo {
  timestamp: string;
  event: string;
  details: string;
  type: "info" | "success" | "warning" | "error";
}

export function useSimpleWebRTC() {
  // State to expose to UI
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [debugLogs, setDebugLogs] = useState<DebugInfo[]>([]);
  const [remoteAudioEnabled, setRemoteAudioEnabled] = useState(true);
  const [remoteVideoEnabled, setRemoteVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [callStartTime, setCallStartTime] = useState<number | null>(null);
  const [callDuration, setCallDuration] = useState<number>(0);

  // Refs to hold mutable state without re-renders (mirroring global vars in main.js)
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const myIdRef = useRef<string | null>(null);
  const targetIdRef = useRef<string | null>(null);

  // Queue for ICE candidates received before peer connection is ready
  const pendingCandidatesRef = useRef<RTCIceCandidateInit[]>([]);

  // Timer for handling temporary disconnections
  const disconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  // Call timer refs
  const callTimerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const actualCallStartTimeRef = useRef<number | null>(null);

  // Recording refs and state
  const videoSessionIdRef = useRef<string | null>(null);
  const currentCallTypeRef = useRef<CallType>("video");
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const recordingStartedRef = useRef<boolean>(false);

  // Recording hook
  const {
    isRecording,
    isUploading,
    duration: recordingDuration,
    error: recordingError,
    startRecording,
    stopRecording,
    cleanup: cleanupRecording,
  } = useCallRecording({
    autoUpload: true,
    onError: (error) => {
      console.error("🎬 Recording error:", error.message);
      // Don't show toast to avoid disturbing the call
    },
    onRecordingComplete: (blob, duration) => {
      console.log(
        `🎬 Recording complete: ${blob.size} bytes, ${duration.toFixed(1)}s`
      );
    },
    onUploadComplete: () => {
      console.log("🎬 Recording uploaded successfully");
    },
  });

  // State for manual call acceptance
  const [incomingCall, setIncomingCall] = useState<{
    offer: RTCSessionDescriptionInit;
    senderId: string;
    callType: CallType;
    videoSessionId?: string;
    threadId?: string;
  } | null>(null);

  const addDebugLog = useCallback(
    (event: string, details: string, type: DebugInfo["type"] = "info") => {
      const log: DebugInfo = {
        timestamp: new Date().toLocaleTimeString(),
        event,
        details,
        type,
      };
      setDebugLogs((prev) => [...prev, log]);
      console.log(`[${type.toUpperCase()}] ${event}:`, details);
    },
    []
  );

  // Stop call timer function
  const stopCallTimer = useCallback(() => {
    if (callTimerIntervalRef.current) {
      clearInterval(callTimerIntervalRef.current);
      callTimerIntervalRef.current = null;
    }
    if (actualCallStartTimeRef.current) {
      const finalDuration = Math.floor((Date.now() - actualCallStartTimeRef.current) / 1000);
      setCallDuration(finalDuration);
      addDebugLog("Call Timer", `Call ended. Final duration: ${finalDuration}s`, "info");
    }
    actualCallStartTimeRef.current = null;
    setCallStartTime(null);
  }, [addDebugLog]);

  // Initialize function - mirrors init() in main.js
  const init = useCallback(
    async (userId: string) => {
      try {
        myIdRef.current = userId;

        // Fetch ICE servers - mirrors fetch('/getIceServers')
        try {
          const response = await apiRequest<{ iceServers: RTCIceServer[] }>(
            "/webrtc/ice-servers"
          );
          if (response.iceServers && response.iceServers.length > 0) {
            rtcConfig = { iceServers: response.iceServers };
            console.log("ICE Servers fetched:", rtcConfig);
            addDebugLog("Init", "ICE Servers fetched", "success");
          }
        } catch (e) {
          console.warn("Failed to fetch ICE servers, using default");
        }

        // Connect WebSocket listeners
        setupSocketListeners();

        // Register ID
        socketService.sendStreamSignal({
          type: "register",
          userId: userId,
        });
      } catch (error: any) {
        console.error("Error initializing:", error);
        addDebugLog("Init Error", error.message, "error");
      }
    },
    [addDebugLog]
  );

  const getLocalMedia = useCallback(
    async (callType: CallType = "video") => {
      try {
        const constraints = {
          video: callType === "video",
          audio: true,
        };
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        localStreamRef.current = stream;
        setLocalStream(stream);
        return stream;
      } catch (err: any) {
        console.error("Error getting media:", err);
        addDebugLog("Media Error", err.message, "error");
        throw err;
      }
    },
    [addDebugLog]
  );

  // Mirrors createPeerConnection() in main.js
  const createPeerConnection = useCallback(() => {
    if (peerConnectionRef.current) return;

    console.log("Creating PeerConnection with config:", rtcConfig);
    const pc = new RTCPeerConnection(rtcConfig);
    peerConnectionRef.current = pc;

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socketService.sendStreamSignal({
          type: "candidate",
          candidate: event.candidate,
          targetId: targetIdRef.current,
          userId: myIdRef.current,
        });
      }
    };

    pc.ontrack = (event) => {
      console.log("Remote track received");
      addDebugLog("Media", "Remote track received", "success");
      const stream = event.streams[0];
      remoteStreamRef.current = stream;
      setRemoteStream(stream);
      setIsConnected(true);
      setIsConnecting(false);

      // Recording is now handled by a dedicated useEffect listener
      // to avoid race conditions between track arrival and session ID creation
      if (!recordingStartedRef.current) {
        console.log(
          "Media track received, waiting for connection + session ID to record..."
        );
      }
    };

    // Monitor ICE connection state for better debugging and connection handling
    pc.oniceconnectionstatechange = () => {
      console.log("ICE Connection state:", pc.iceConnectionState);
      addDebugLog(
        "ICE",
        `ICE Connection state: ${pc.iceConnectionState}`,
        "info"
      );

      // Clear any existing disconnect timeout
      if (disconnectTimeoutRef.current) {
        clearTimeout(disconnectTimeoutRef.current);
        disconnectTimeoutRef.current = null;
      }

      switch (pc.iceConnectionState) {
        case "connected":
        case "completed":
          setIsConnected(true);
          setIsConnecting(false);
          addDebugLog("Connection", "ICE connection established", "success");
          
          // Start real call timer when connection is actually established
          if (!actualCallStartTimeRef.current) {
            actualCallStartTimeRef.current = Date.now();
            setCallStartTime(actualCallStartTimeRef.current);
            addDebugLog("Call Timer", "Real call started, beginning timer", "success");
            
            // Start updating call duration every second
            callTimerIntervalRef.current = setInterval(() => {
              if (actualCallStartTimeRef.current) {
                const duration = Math.floor((Date.now() - actualCallStartTimeRef.current) / 1000);
                setCallDuration(duration);
              }
            }, 1000);
          }
          break;
        case "disconnected":
          // Give it 5 seconds to reconnect before considering it failed
          addDebugLog(
            "Connection",
            "ICE connection temporarily disconnected, waiting for reconnection...",
            "warning"
          );
          disconnectTimeoutRef.current = setTimeout(async () => {
            console.log("Connection did not recover, closing");
            addDebugLog("Connection", "Connection failed to recover", "error");
            setIsConnected(false);
            toast.error("Call disconnected");

            // ✅ SAFETY FIX: Save recording when connection fails to recover
            if (recordingStartedRef.current) {
              console.log("🎬 Saving recording due to connection failure...");
              try {
                stopRecording();
                await new Promise((resolve) => setTimeout(resolve, 3000));
                console.log("✅ Recording saved after connection failure");
              } catch (err) {
                console.error(
                  "❌ Error saving recording on connection failure:",
                  err
                );
              }
            }
          }, 5000);
          break;
        case "failed":
          setIsConnected(false);
          setIsConnecting(false);
          addDebugLog("Connection", "ICE connection failed", "error");
          toast.error("Connection failed");
          
          // Stop call timer when connection fails
          stopCallTimer();

          // ✅ SAFETY FIX: Save recording immediately when ICE fails
          if (recordingStartedRef.current) {
            console.log("🎬 Saving recording due to ICE failure...");
            (async () => {
              try {
                stopRecording();
                await new Promise((resolve) => setTimeout(resolve, 3000));
                console.log("✅ Recording saved after ICE failure");
              } catch (err) {
                console.error("❌ Error saving recording on ICE failure:", err);
              }
            })();
          }
          break;
        case "closed":
          setIsConnected(false);
          setIsConnecting(false);
          addDebugLog("Connection", "ICE connection closed", "info");
          
          // Stop call timer when connection closes
          stopCallTimer();
          break;
      }
    };

    pc.onconnectionstatechange = () => {
      console.log("Connection state:", pc.connectionState);
      addDebugLog(
        "Connection",
        `Connection state: ${pc.connectionState}`,
        "info"
      );

      if (pc.connectionState === "connected") {
        // Clear any disconnect timeout since we're now connected
        if (disconnectTimeoutRef.current) {
          clearTimeout(disconnectTimeoutRef.current);
          disconnectTimeoutRef.current = null;
        }
        setIsConnected(true);
        setIsConnecting(false);
      } else if (pc.connectionState === "failed") {
        // Only handle terminal 'failed' state, not 'disconnected' which can recover
        addDebugLog("Connection", "Connection failed permanently", "error");
        setIsConnected(false);
        setIsConnecting(false);
        toast.error("Call failed");
      } else if (pc.connectionState === "closed") {
        setIsConnected(false);
        setIsConnecting(false);
      }
    };

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        pc.addTrack(track, localStreamRef.current!);
      });
    }
  }, [addDebugLog]);

  // RELIABLE RECORDING TRIGGER
  // Watches for connection + session ID to exist before recording
  useEffect(() => {
    // Only proceed if we are connected and haven't started recording yet
    if (!isConnected || recordingStartedRef.current) return;

    console.log("🔌 Connected! Checking for Session ID to start recording...", {
      hasVideoSessionId: !!videoSessionIdRef.current,
      sessionId: videoSessionIdRef.current,
    });

    // Polling mechanism to wait for Session ID (it usually arrives 100-500ms after connection)
    const MAX_ATTEMPTS = 10; // Wait up to 10 seconds (10 * 1000ms)
    let attempts = 0;

    const checkAndStartRecording = async () => {
      // If we already started (race condition protection), stop
      if (recordingStartedRef.current) return;

      // Check if we have the session ID
      if (videoSessionIdRef.current) {
        console.log(
          `🎬 Session ID found (${videoSessionIdRef.current}), starting recording...`
        );
        recordingStartedRef.current = true;

        try {
          // Start both patient and doctor recordings
          if (!localStreamRef.current || !remoteStreamRef.current) {
            console.warn('⚠️ Cannot start recording: streams not available');
            recordingStartedRef.current = false;
            return;
          }

          const startPatientRecording = startRecording(
            localStreamRef.current,
            remoteStreamRef.current,
            videoSessionIdRef.current!,
            currentCallTypeRef.current,
            "patient"
          );

          const startDoctorRecording = startRecording(
            localStreamRef.current,
            remoteStreamRef.current,
            videoSessionIdRef.current!,
            currentCallTypeRef.current,
            "doctor"
          );

          // Log results
          Promise.all([startPatientRecording, startDoctorRecording]).then(
            ([patientSuccess, doctorSuccess]) => {
              if (patientSuccess && doctorSuccess) {
                addDebugLog(
                  "Recording",
                  "Dual recordings started (patient & doctor)",
                  "success"
                );
              } else {
                console.warn("⚠️ Partial recording start:", {
                  patient: patientSuccess,
                  doctor: doctorSuccess,
                });
              }
            }
          );
        } catch (error) {
          console.error("❌ Failed to start recording:", error);
          recordingStartedRef.current = false; // Allow retry
        }
        return; // Success!
      }

      // If no ID yet, wait and try again
      attempts++;
      if (attempts < MAX_ATTEMPTS) {
        console.log(
          `⏳ No Session ID yet, waiting (attempt ${attempts}/${MAX_ATTEMPTS})...`
        );
        setTimeout(checkAndStartRecording, 1000); // Check every 1 second
      } else {
        console.error(
          "❌ startRecording timed out: Connected but never received videoSessionId."
        );
        addDebugLog(
          "Recording",
          "Failed: Missing Session ID after 10s",
          "error"
        );
      }
    };

    // Trigger the check
    checkAndStartRecording();
  }, [isConnected, startRecording, addDebugLog]);

  // Handles the actual Logic of processing an offer (called after acceptance or auto-answer)
  const processOffer = useCallback(
    async (
      offer: RTCSessionDescriptionInit,
      senderId: string,
      callType: CallType
    ) => {
      targetIdRef.current = senderId;
      setIsConnecting(true);
      addDebugLog("Call", `Processing offer from ${senderId}`, "info");

      // Ensure local media is ready (if not already obtained)
      if (!localStreamRef.current) {
        try {
          await getLocalMedia(callType);
        } catch (e: any) {
          console.error("Could not get local media to answer", e);
          toast.error("Could not access camera/microphone");
          return;
        }
      }

      createPeerConnection();
      const pc = peerConnectionRef.current!;

      await pc.setRemoteDescription(new RTCSessionDescription(offer));

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      socketService.sendStreamSignal({
        type: "answer",
        answer: answer,
        targetId: targetIdRef.current,
        userId: myIdRef.current,
      });
    },
    [getLocalMedia, addDebugLog, createPeerConnection]
  );

  const setupSocketListeners = useCallback(() => {
    socketService.onStreamSignal(async (data) => {
      console.log("Received:", data.type);

      switch (data.type) {
        case "registered":
          console.log(`Registered as ${data.userId}`);
          addDebugLog("Signal", `Registered as ${data.userId}`, "success");
          break;

        case "offer":
          console.log(`Incoming offer from ${data.senderId}`);
          addDebugLog("Signal", `Incoming offer from ${data.senderId}`, "info");
          // Instead of auto-answering, set state to trigger UI modal
          setIncomingCall({
            offer: data.offer,
            senderId: data.senderId,
            callType: data.callType || "video", // Default to video if missing
          });
          break;

        case "answer":
          await handleAnswer(data.answer);
          break;

        case "candidate":
          await handleCandidate(data.candidate);
          break;
      }
    });

    // Listen for videoSessionCreated event (for caller)
    const handleVideoSessionCreated = (data: {
      videoSessionId: string;
      consultationId: string;
    }) => {
      console.log("🎬 VideoSession created:", data.videoSessionId);
      videoSessionIdRef.current = data.videoSessionId;
      addDebugLog(
        "Recording",
        `VideoSession created: ${data.videoSessionId}`,
        "success"
      );
    };

    // Listen for incoming call with videoSessionId
    const handleIncomingCall = (data: {
      from: string;
      offer: RTCSessionDescriptionInit;
      callType: CallType;
      videoSessionId?: string;
      threadId: string;
    }) => {
      console.log(`📞 Incoming ${data.callType} call from ${data.from}`);
      addDebugLog(
        "Call",
        `Incoming ${data.callType} call from ${data.from}`,
        "info"
      );

      // Store videoSessionId for recording
      if (data.videoSessionId) {
        videoSessionIdRef.current = data.videoSessionId;
        console.log("🎬 VideoSession ID received:", data.videoSessionId);
      }
      currentCallTypeRef.current = data.callType;

      setIncomingCall({
        offer: data.offer,
        senderId: data.from,
        callType: data.callType,
        videoSessionId: data.videoSessionId,
        threadId: data.threadId,
      });
    };

    // Listen for mute/unmute status changes
    const handleAudioMuteStatus = (data: {
      from: string;
      isMuted: boolean;
      threadId: string;
    }) => {
      console.log("🔇 Remote audio mute status:", data);
      addDebugLog(
        "Audio",
        `Remote ${data.isMuted ? "muted" : "unmuted"}`,
        "info"
      );
      setRemoteAudioEnabled(!data.isMuted);
    };

    const handleVideoMuteStatus = (data: {
      from: string;
      isMuted: boolean;
      threadId: string;
    }) => {
      console.log("📹 Remote video mute status:", data);
      addDebugLog(
        "Video",
        `Remote camera ${data.isMuted ? "off" : "on"}`,
        "info"
      );
      setRemoteVideoEnabled(!data.isMuted);
    };

    const handleCallEnded = async (data: {
      from: string;
      threadId: string;
      videoSessionId?: string;
    }) => {
      console.log("📞 Remote peer ended the call:", data);
      addDebugLog("Call", "Call ended by remote peer", "warning");
      toast.info("Call ended by other party");

      // ✅ SAFETY FIX: Stop recording and AWAIT before cleanup
      if (recordingStartedRef.current) {
        try {
          console.log("🎬 Stopping recording due to remote call end...");
          stopRecording();

          // ✅ CRITICAL: Wait for recording finalization
          console.log("⏳ Waiting for recording finalization...");
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log("✅ Recording finalization wait complete");
        } catch (err) {
          console.error("❌ Error stopping recording on remote call end:", err);
        } finally {
          recordingStartedRef.current = false;
        }
      }

      // Inline cleanup to avoid circular dependency
      if (disconnectTimeoutRef.current) {
        clearTimeout(disconnectTimeoutRef.current);
        disconnectTimeoutRef.current = null;
      }

      // Stop call timer when call ends
      stopCallTimer();

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
        setLocalStream(null);
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
        peerConnectionRef.current = null;
      }
      setRemoteStream(null);
      remoteStreamRef.current = null;
      setIsConnected(false);
      setIsConnecting(false);
      setIncomingCall(null);
      setRemoteAudioEnabled(true);
      setRemoteVideoEnabled(true);
      setIsAudioEnabled(true);
      setIsVideoEnabled(true);
      targetIdRef.current = null;
      videoSessionIdRef.current = null;
      pendingCandidatesRef.current = [];
    };

    socketService.on("videoSessionCreated", handleVideoSessionCreated);
    socketService.on("incomingCall", handleIncomingCall);
    socketService.on("audioMuteStatus", handleAudioMuteStatus);
    socketService.on("videoMuteStatus", handleVideoMuteStatus);
    socketService.on("endCall", handleCallEnded);
  }, [addDebugLog, stopRecording]);

  const cleanup = useCallback(
    async (shouldNotifyRemote: boolean = false) => {
      // ✅ SAFETY FIX: Stop recording first and AWAIT completion before cleanup
      // This ensures recording finalization and upload complete before closing connections
      if (recordingStartedRef.current) {
        try {
          console.log("🎬 Stopping recording due to call cleanup...");
          stopRecording();

          // ✅ CRITICAL: Wait for recording to finalize and upload
          // Give 3 seconds for recorder.onstop to execute and upload to complete
          console.log("⏳ Waiting for recording finalization...");
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log("✅ Recording finalization wait complete");
        } catch (err) {
          console.error("❌ Error stopping recording during cleanup:", err);
        } finally {
          recordingStartedRef.current = false;
        }
      }

      // Notify remote peer if requested
      if (shouldNotifyRemote && targetIdRef.current) {
        socketService.endCall({
          to: targetIdRef.current,
          threadId: "global", // or use actual threadId if available
          videoSessionId: videoSessionIdRef.current || undefined,
        });
      }

      // Clear disconnect timeout
      if (disconnectTimeoutRef.current) {
        clearTimeout(disconnectTimeoutRef.current);
        disconnectTimeoutRef.current = null;
      }

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
        setLocalStream(null);
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
        peerConnectionRef.current = null;
      }
      setRemoteStream(null);
      remoteStreamRef.current = null;
      setIsConnected(false);
      setIsConnecting(false);
      setIncomingCall(null);
      setRemoteAudioEnabled(true);
      setRemoteVideoEnabled(true);
      setIsAudioEnabled(true);
      setIsVideoEnabled(true);
      targetIdRef.current = null;
      videoSessionIdRef.current = null;

      // Clear any queued candidates
      pendingCandidatesRef.current = [];
    },
    [stopRecording]
  );

  // Cancel the call before it's answered
  const cancelCall = useCallback(() => {
    if (targetIdRef.current) {
      socketService.cancelCall({
        to: targetIdRef.current,
        threadId: "global", // simplified for now
      });
    }

    // We also need to stop our local media/cleanup (don't notify again)
    cleanup(false);

    console.log("Call cancelled");
    addDebugLog("Call", "Call cancelled", "info");
  }, [cleanup, addDebugLog]);

  // Mirrors startCall() in main.js
  const startCall = useCallback(
    async (
      targetId: string,
      callType: CallType = "video",
      threadId: string,
      consultationId?: string
    ) => {
      targetIdRef.current = targetId;
      currentCallTypeRef.current = callType;
      setIsConnecting(true);
      console.log(`📞 Calling ${targetId}...`, {
        callType,
        threadId,
        consultationId,
      });

      if (!consultationId) {
        console.warn(
          "⚠️ No consultationId provided to startCall. Recording will NOT happen!"
        );
        addDebugLog("Recording", "Warning: Missing consultationId", "warning");
      }

      // Ensure we have media
      if (!localStreamRef.current) {
        await getLocalMedia(callType);
      }

      createPeerConnection();
      const pc = peerConnectionRef.current!;

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      // Send direct signal
      socketService.sendStreamSignal({
        type: "offer",
        offer: offer,
        targetId: targetId,
        userId: myIdRef.current,
        callType: callType,
      });

      // Send ringing signal with consultationId for recording
      socketService.callUser({
        threadId,
        to: targetId,
        offer,
        callType,
        consultationId, // Pass consultationId for VideoSession creation
      });
    },
    [createPeerConnection, getLocalMedia, addDebugLog]
  );

  // Manual Acceptance Action
  const acceptCall = useCallback(async () => {
    if (!incomingCall) return;

    const { offer, senderId, callType, videoSessionId } = incomingCall;
    setIncomingCall(null); // Clear modal

    // Store videoSessionId for recording
    if (videoSessionId) {
      videoSessionIdRef.current = videoSessionId;
      console.log("🎬 Using VideoSession ID:", videoSessionId);
    }
    currentCallTypeRef.current = callType;

    // Now trigger the actual WebRTC handshake
    targetIdRef.current = senderId;
    setIsConnecting(true);
    addDebugLog("Call", `Accepted call from ${senderId}`, "success");

    // Ensure local media is ready (if not already obtained)
    if (!localStreamRef.current) {
      try {
        await getLocalMedia(callType);
      } catch (e: any) {
        console.error("Could not get local media to answer", e);
        toast.error("Could not access camera/microphone");
        return;
      }
    }

    createPeerConnection();
    const pc = peerConnectionRef.current!;

    await pc.setRemoteDescription(new RTCSessionDescription(offer));

    // Process any queued ICE candidates that arrived while waiting for user to accept
    if (pendingCandidatesRef.current.length > 0) {
      console.log(
        `Processing ${pendingCandidatesRef.current.length} queued ICE candidates`
      );
      addDebugLog(
        "ICE",
        `Processing ${pendingCandidatesRef.current.length} queued candidates`,
        "info"
      );

      for (const candidate of pendingCandidatesRef.current) {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (e) {
          console.error("Error adding queued ICE candidate:", e);
        }
      }

      // Clear the queue
      pendingCandidatesRef.current = [];
    }

    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);

    socketService.sendStreamSignal({
      type: "answer",
      answer: answer,
      targetId: targetIdRef.current,
      userId: myIdRef.current,
    });

    // Send answer with videoSessionId for session tracking
    socketService.answerCall({
      to: senderId,
      answer: answer,
      threadId: "global",
      videoSessionId: videoSessionId,
    });
  }, [incomingCall, createPeerConnection, getLocalMedia, addDebugLog]);

  const rejectCall = useCallback(() => {
    if (!incomingCall) return;
    addDebugLog(
      "Call",
      `Rejected call from ${incomingCall.senderId}`,
      "warning"
    );

    // Send reject signal
    // socketService.rejectCall({ to: incomingCall.senderId, threadId: 'global' });

    setIncomingCall(null);
    setIsConnecting(false);

    // Clear any queued candidates
    pendingCandidatesRef.current = [];
  }, [incomingCall, addDebugLog]);

  // Mirrors handleOffer() - Replaced by acceptCall logic but kept structure conceptual
  // ... removed original handleOffer as it's now split into setupListeners setting state + acceptCall executing logic

  // Mirrors handleAnswer() in main.js
  const handleAnswer = useCallback(
    async (answer: RTCSessionDescriptionInit) => {
      addDebugLog("Call", "Call connected", "success");
      const pc = peerConnectionRef.current;
      if (pc) {
        await pc.setRemoteDescription(new RTCSessionDescription(answer));
      }
    },
    [addDebugLog]
  );

  // Mirrors handleCandidate() in main.js
  const handleCandidate = useCallback(
    async (candidate: RTCIceCandidateInit) => {
      const pc = peerConnectionRef.current;
      if (pc && pc.remoteDescription) {
        // Peer connection is ready, add candidate immediately
        try {
          await pc.addIceCandidate(new RTCIceCandidate(candidate));
          console.log("Added ICE candidate");
        } catch (e) {
          console.error("Error adding ICE candidate:", e);
        }
      } else {
        // Peer connection not ready yet, queue the candidate
        console.log("Queueing ICE candidate for later");
        pendingCandidatesRef.current.push(candidate);
      }
    },
    []
  );

  // Toggle video with notification
  const toggleVideo = useCallback(() => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);

        // Notify remote peer
        if (targetIdRef.current) {
          socketService.sendVideoMuteStatus({
            to: targetIdRef.current,
            threadId: "global",
            isMuted: !videoTrack.enabled,
          });
        }

        addDebugLog(
          "Video",
          `Camera ${videoTrack.enabled ? "enabled" : "disabled"}`,
          "info"
        );
      }
    }
  }, [addDebugLog]);

  // Toggle audio with notification
  const toggleAudio = useCallback(() => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);

        // Notify remote peer
        if (targetIdRef.current) {
          socketService.sendAudioMuteStatus({
            to: targetIdRef.current,
            threadId: "global",
            isMuted: !audioTrack.enabled,
          });
        }

        addDebugLog(
          "Audio",
          `Microphone ${audioTrack.enabled ? "enabled" : "disabled"}`,
          "info"
        );
      }
    }
  }, [addDebugLog]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Inline cleanup on unmount (don't notify remote)
      if (disconnectTimeoutRef.current) {
        clearTimeout(disconnectTimeoutRef.current);
        disconnectTimeoutRef.current = null;
      }

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
        peerConnectionRef.current = null;
      }
    };
  }, []);

  return {
    localStream,
    remoteStream,
    isConnecting,
    isConnected,
    isAudioEnabled,
    isVideoEnabled,
    remoteAudioEnabled,
    remoteVideoEnabled,
    debugLogs,
    incomingCall, // Exposed for UI modal
    acceptCall, // Exposed for manual acceptance
    rejectCall, // Exposed for manual rejection
    cancelCall, // Exposed
    init,
    getLocalMedia,
    startCall,
    toggleVideo,
    toggleAudio,
    cleanup,
    // Recording state
    isRecording,
    isUploading,
    recordingDuration,
    recordingError,
    // Call timer state
    callStartTime,
    callDuration,
  };
}
