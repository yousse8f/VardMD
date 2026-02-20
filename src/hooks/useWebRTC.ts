import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import socketService from '../services/socketService';
import { CallType, DEFAULT_WEBRTC_CONFIG } from '../types/calls';

interface UseWebRTCOptions {
  onRemoteStream?: (stream: MediaStream) => void;
  onCallEnded?: () => void;
  onError?: (error: Error) => void;
}

export function useWebRTC(options: UseWebRTCOptions = {}) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [remoteAudioEnabled, setRemoteAudioEnabled] = useState(true);
  const [remoteVideoEnabled, setRemoteVideoEnabled] = useState(true);
  const [currentThreadId, setCurrentThreadId] = useState<string | null>(null);
  const [currentRecipientId, setCurrentRecipientId] = useState<string | null>(null);

  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);

  console.log('🔄 useWebRTC hook render:', { 
    isConnecting, 
    isConnected, 
    hasLocalStream: !!localStream, 
    hasRemoteStream: !!remoteStream,
    hasPeerConnection: !!peerConnectionRef.current,
    remoteStreamTracks: remoteStream?.getTracks().length || 0
  });

  /**
   * Initialize local media stream
   */
  const initializeLocalStream = useCallback(async (callType: CallType): Promise<MediaStream> => {
    try {
      const constraints: MediaStreamConstraints = {
        audio: true,
        video: callType === 'video' ? {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } : false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      localStreamRef.current = stream;
      setLocalStream(stream);
      return stream;
    } catch (error: any) {
      console.error('❌ Failed to get local media:', error);
      const errorMessage = error.name === 'NotAllowedError' 
        ? 'Camera/microphone access denied. Please allow access and try again.'
        : error.name === 'NotFoundError'
        ? 'No camera/microphone found. Please check your devices.'
        : 'Failed to access camera/microphone. Please check your settings.';
      
      toast.error(errorMessage);
      options.onError?.(new Error(errorMessage));
      throw error;
    }
  }, [options]);

  /**
   * Create peer connection
   */
  const createPeerConnection = useCallback((): RTCPeerConnection => {
    console.log('🔗 Creating peer connection with config:', {

      iceServers: DEFAULT_WEBRTC_CONFIG.iceServers.map(s => ({
        urls: Array.isArray(s.urls) ? s.urls : [s.urls],
        hasCredentials: !!(s.username && s.credential),
        isTURN: !!(s.username && s.credential)
      })),
      iceCandidatePoolSize: DEFAULT_WEBRTC_CONFIG.iceCandidatePoolSize,
      iceTransportPolicy: DEFAULT_WEBRTC_CONFIG.iceTransportPolicy

    
    // Verify TURN servers are configured
    const hasTURN = DEFAULT_WEBRTC_CONFIG.iceServers.some(s => s.username && s.credential);
    if (!hasTURN) {
      console.error('❌ CRITICAL: No TURN servers configured! Cross-network calls will fail.');
      console.error('Please set VITE_TURN_URLS, VITE_TURN_USERNAME, and VITE_TURN_CREDENTIAL environment variables.');
    } else {
      console.log('✅ TURN servers configured in ICE servers list');
    }
    
    const pc = new RTCPeerConnection(DEFAULT_WEBRTC_CONFIG);
    // Handle ICE candidate errors (critical for TURN debugging)
    pc.onicecandidateerror = (event: RTCPeerConnectionIceErrorEvent) => {
      console.error('[ICE CANDIDATE ERROR]', {
        address: event.address,
        port: event.port,
        url: event.url,
        errorCode: event.errorCode,
        errorText: event.errorText
      });
      
      if (event.url?.includes('turn:')) {
        console.error('❌ TURN server error detected! Check TURN credentials and reachability.');
      }
    };

    // Handle ICE gathering state changes
    pc.onicegatheringstatechange = () => {
      console.log('[ICE GATHERING STATE]', pc.iceGatheringState);
      
      if (pc.iceGatheringState === 'complete') {
        console.log('✅ ICE gathering complete');
      }
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        const cand = event.candidate;
        const candString = cand.candidate || '';
        
        // Log raw candidate string for detailed debugging
        console.log('[LOCAL CANDIDATE]', candString);
        
        // Parse candidate details
        const parts = candString.split(' ');
        const candidateType = parts[7] || cand.type; // e.g., 'host', 'srflx', 'relay'
        const protocol = parts[2]?.toUpperCase() || cand.protocol?.toUpperCase() || 'UNKNOWN';
        const address = parts[4] || cand.address || 'unknown';
        const port = parts[5] || cand.port?.toString() || 'unknown';
        
        console.log(`🧊 ICE candidate (${candidateType}):`, {
          type: candidateType,
          protocol: protocol,
          address: address,
          port: port,
          priority: cand.priority,
          isRelay: candidateType === 'relay',
          willWorkCrossNetwork: candidateType === 'relay' || candidateType === 'srflx'
        });
        
        if (candidateType === 'relay' && protocol === 'TCP') {
          console.log('✅ TCP RELAY candidate - will bypass UDP firewall!');
        } else if (candidateType === 'relay') {
          console.log('✅ RELAY candidate (UDP) - TURN server is working!');
        } else if (candidateType === 'srflx') {
          console.log('⚠️ Server reflexive candidate - may work with simple NAT');
        } else if (candidateType === 'host') {
          console.log('⚠️ Host candidate - only works on same network');
        }
        // ICE candidate will be sent by the caller
      } else {
        console.log('🧊 ICE gathering completed (null candidate)');
      }
    };

    pc.ontrack = (event) => {
      console.log('📺 Remote track received:', {
        trackCount: event.streams.length,
        track: {
          kind: event.track.kind,
          enabled: event.track.enabled,
          readyState: event.track.readyState,
          muted: event.track.muted
        }
      });
      const stream = event.streams[0];
      if (stream) {
        console.log('📺 Setting remote stream:', {
          streamId: stream.id,
          tracks: stream.getTracks().map(t => ({ 
            kind: t.kind, 
            enabled: t.enabled, 
            readyState: t.readyState,
            muted: t.muted
          }))
        });
        
        // Set up track event listeners to monitor stream health
        stream.getTracks().forEach(track => {
          track.onended = () => {
            console.log('🔚 Remote track ended:', track.kind);
          };
          track.onmute = () => {
            console.log('🔇 Remote track muted:', track.kind);
          };
          track.onunmute = () => {
            console.log('🔊 Remote track unmuted:', track.kind);
          };
        });
        
        setRemoteStream(stream);
        options.onRemoteStream?.(stream);
      } else {
        console.log('❌ No remote stream in ontrack event');
      }
    };

    pc.onconnectionstatechange = () => {
      console.log('🔗 Connection state changed:', {
        connectionState: pc.connectionState,
        iceConnectionState: pc.iceConnectionState,
        iceGatheringState: pc.iceGatheringState,
        signalingState: pc.signalingState
      });
      
      if (pc.connectionState === 'connected') {
        setIsConnected(true);
        setIsConnecting(false);
        toast.success('Call connected');
      } else if (pc.connectionState === 'connecting') {
        setIsConnecting(true);
        setIsConnected(false);
      } else if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
        console.log('❌ Connection failed or disconnected');
        setIsConnected(false);
        setIsConnecting(false);
        if (pc.connectionState === 'failed') {
          toast.error('Call connection failed');
        }
      } else if (pc.connectionState === 'closed') {
        setIsConnected(false);
        setIsConnecting(false);
      }
    };

    pc.onicegatheringstatechange = () => {
      console.log('🧊 ICE gathering state changed:', {
        iceGatheringState: pc.iceGatheringState,
        iceConnectionState: pc.iceConnectionState
      });
      
      if (pc.iceGatheringState === 'complete') {
        console.log('✅ ICE gathering complete');
      }
    };

    pc.oniceconnectionstatechange = () => {
      const state = pc.iceConnectionState;
      console.log('🧊 ICE connection state changed:', {
        iceConnectionState: state,
        iceGatheringState: pc.iceGatheringState,
        connectionState: pc.connectionState,
        localDescription: pc.localDescription?.type,
        remoteDescription: pc.remoteDescription?.type
      });
      
      if (state === 'failed') {
        console.error('❌ ICE connection FAILED - no connectivity established');
        console.error('This usually means:');
        console.error('  1. TURN servers not configured or not accessible');
        console.error('  2. Firewall blocking UDP/TCP ports');
        console.error('  3. Only host candidates available (same network only)');
        toast.error('Connection failed - check TURN server configuration');
        
        // Attempt ICE restart
        pc.createOffer({ iceRestart: true }).then(offer => {
          return pc.setLocalDescription(offer);
        }).then(() => {
          console.log('🔄 ICE restart offer created');
          // Note: In a real implementation, you'd send this offer to the remote peer
        }).catch(err => {
          console.error('❌ ICE restart failed:', err);
        });
        
      } else if (state === 'disconnected') {
        console.warn('⚠️ ICE connection DISCONNECTED - waiting for reconnection...');
        toast.warning('Connection lost - attempting to reconnect...');
        
        // Set a timeout to detect if connection doesn't recover
        setTimeout(() => {
          if (pc.iceConnectionState === 'disconnected') {
            console.warn('⚠️ ICE connection still disconnected after 5s - likely network issue');
            toast.error('Connection lost - check network and TURN server');
          }
        }, 5000);
        
      } else if (state === 'checking') {
        console.log('🔍 ICE connection checking - testing candidate pairs...');
        
      } else if (state === 'connected' || state === 'completed') {
        console.log('✅ ICE connection ESTABLISHED successfully!');
        if (state === 'completed') {
          console.log('✅ ICE connection completed - all candidates tested');
        }
      }
    };

    peerConnectionRef.current = pc;
    return pc;
  }, [options]);

  /**
   * Start a call (caller side)
   */
  const startCall = useCallback(async (
    callType: CallType,
    threadId: string,
    recipientId: string
  ): Promise<void> => {
    try {
      console.log('🚀 Starting call process...', { callType, threadId, recipientId });
      setIsConnecting(true);
      setCurrentThreadId(threadId);
      setCurrentRecipientId(recipientId);
      
      // Get local media stream
      console.log('📹 Getting local media stream...');
      const stream = await initializeLocalStream(callType);
      console.log('✅ Local media stream obtained', { videoTracks: stream.getVideoTracks().length, audioTracks: stream.getAudioTracks().length });
      
      // Create peer connection
      console.log('🔗 Creating peer connection...');
      const pc = createPeerConnection();
      
      // Add local tracks to peer connection
      stream.getTracks().forEach((track: MediaStreamTrack) => {
        console.log('➕ Adding track to peer connection:', { kind: track.kind, enabled: track.enabled });
        pc.addTrack(track, stream);
      });

      // Setup ICE candidate handler with detailed logging
      pc.onicecandidate = (event: RTCPeerConnectionIceEvent) => {
        if (event.candidate) {
          const cand = event.candidate;
          const candString = cand.candidate || '';
          
          // Log raw candidate string for detailed debugging
          console.log('[LOCAL CANDIDATE]', candString);
          
          // Parse candidate details
          const parts = candString.split(' ');
          const candidateType = parts[7] || cand.type; // e.g., 'host', 'srflx', 'relay'
          const protocol = parts[2]?.toUpperCase() || cand.protocol?.toUpperCase() || 'UNKNOWN';
          const address = parts[4] || cand.address || 'unknown';
          const port = parts[5] || cand.port?.toString() || 'unknown';
          
          console.log(`🧊 ICE candidate (${candidateType}):`, {
            type: candidateType,
            protocol: protocol,
            address: address,
            port: port,
            priority: cand.priority,
            foundation: cand.foundation,
            isRelay: candidateType === 'relay',
            isRelayRequired: true // We need relay for cross-network
          });
          
          if (candidateType === 'relay' && protocol === 'TCP') {
            console.log('✅ TCP RELAY candidate generated - will bypass UDP firewall!');
          } else if (candidateType === 'relay') {
            console.log('✅ RELAY candidate (UDP) generated - TURN server is working!');
          } else if (candidateType === 'srflx') {
            console.log('⚠️ Server reflexive candidate - may work if no NAT/firewall issues');
          } else if (candidateType === 'host') {
            console.log('⚠️ Host candidate - will only work on same network');
          }
          
          socketService.sendIceCandidate({
            to: recipientId,
            candidate: {
              candidate: event.candidate.candidate,
              sdpMLineIndex: event.candidate.sdpMLineIndex,
              sdpMid: event.candidate.sdpMid,
              usernameFragment: event.candidate.usernameFragment
            },
            threadId
          });
        } else {
          console.log('🧊 ICE gathering completed - checking if we have relay candidates...');
          // Log final connection state
          setTimeout(() => {
            console.log('🔗 Final connection state:', {
              connectionState: pc.connectionState,
              iceConnectionState: pc.iceConnectionState,
              iceGatheringState: pc.iceGatheringState
            });
          }, 1000);
        }
      };

      // Create and set local description (offer) with specific constraints
      console.log('📝 Creating offer with constraints...');
      const offerOptions = {
        offerToReceiveAudio: true,
        offerToReceiveVideo: callType === 'video',
        iceRestart: false
      };
      const offer = await pc.createOffer(offerOptions);
      console.log('📝 Offer created:', {
        type: offer.type,
        sdpLength: offer.sdp?.length || 0,
        hasAudio: offer.sdp?.includes('m=audio'),
        hasVideo: offer.sdp?.includes('m=video')
      });
      await pc.setLocalDescription(offer);
      console.log('✅ Local description set (offer):', {
        signalingState: pc.signalingState,
        localDescription: pc.localDescription?.type
      });

      // Send offer through socket
      console.log('📤 Sending call offer...');
      socketService.callUser({
        threadId,
        to: recipientId,
        offer: {
          type: offer.type,
          sdp: offer.sdp
        },
        callType
      });

      console.log('📞 Call initiated successfully');
    } catch (error: any) {
      console.error('❌ Failed to start call:', error);
      setIsConnecting(false);
      stopCall();
      throw error;
    }
  }, [createPeerConnection, initializeLocalStream]);

  /**
   * Answer a call (receiver side)
   */
  const answerCall = useCallback(async (
    offer: RTCSessionDescriptionInit,
    threadId: string,
    callerId: string,
    callType: CallType
  ): Promise<void> => {
    try {
      setIsConnecting(true);
      setCurrentThreadId(threadId);
      setCurrentRecipientId(callerId);

      // Get local media stream
      const stream = await initializeLocalStream(callType);
      
      // Create peer connection
      const pc = createPeerConnection();
      
      // Add local tracks to peer connection
      stream.getTracks().forEach((track: MediaStreamTrack) => {
        pc.addTrack(track, stream);
      });

      // Setup ICE candidate handler with detailed logging
      pc.onicecandidate = (event: RTCPeerConnectionIceEvent) => {
        if (event.candidate) {
          const cand = event.candidate;
          const candString = cand.candidate || '';
          
          // Log raw candidate string for detailed debugging
          console.log('[LOCAL CANDIDATE]', candString);
          
          // Parse candidate details
          const parts = candString.split(' ');
          const candidateType = parts[7] || cand.type; // e.g., 'host', 'srflx', 'relay'
          const protocol = parts[2]?.toUpperCase() || cand.protocol?.toUpperCase() || 'UNKNOWN';
          const address = parts[4] || cand.address || 'unknown';
          const port = parts[5] || cand.port?.toString() || 'unknown';
          
          console.log(`🧊 ICE candidate (answer) (${candidateType}):`, {
            type: candidateType,
            protocol: protocol,
            address: address,
            port: port,
            priority: cand.priority,
            foundation: cand.foundation,
            isRelay: candidateType === 'relay'
          });
          
          if (candidateType === 'relay' && protocol === 'TCP') {
            console.log('✅ TCP RELAY candidate generated (answer side) - will bypass UDP firewall!');
          } else if (candidateType === 'relay') {
            console.log('✅ RELAY candidate (UDP) generated (answer side) - TURN working!');
          } else if (candidateType === 'srflx') {
            console.log('⚠️ Server reflexive candidate - may work with simple NAT');
          } else if (candidateType === 'host') {
            console.log('⚠️ Host candidate - only works on same network');
          }
          
          socketService.sendIceCandidate({
            to: callerId,
            candidate: {
              candidate: event.candidate.candidate,
              sdpMLineIndex: event.candidate.sdpMLineIndex,
              sdpMid: event.candidate.sdpMid,
              usernameFragment: event.candidate.usernameFragment
            },
            threadId
          });
        } else {
          console.log('🧊 ICE gathering completed (answer side)');
        }
      };

      // Set remote description (offer)
      console.log('📝 Setting remote description (offer):', {
        type: offer.type,
        sdpLength: offer.sdp?.length || 0
      });
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      console.log('✅ Remote description set, signaling state:', pc.signalingState);

      // Create and set local description (answer)
      console.log('📝 Creating answer...');
      const answerOptions = {
        offerToReceiveAudio: true,
        offerToReceiveVideo: callType === 'video'
      };
      const answer = await pc.createAnswer(answerOptions);
      console.log('📝 Answer created:', {
        type: answer.type,
        sdpLength: answer.sdp?.length || 0,
        hasAudio: answer.sdp?.includes('m=audio'),
        hasVideo: answer.sdp?.includes('m=video')
      });
      await pc.setLocalDescription(answer);
      console.log('✅ Local description set (answer):', {
        signalingState: pc.signalingState,
        localDescription: pc.localDescription?.type
      });

      // Send answer through socket
      socketService.answerCall({
        to: callerId,
        answer: {
          type: answer.type,
          sdp: answer.sdp
        },
        threadId
      });

      console.log('✅ Call answered');
    } catch (error: any) {
      console.error('❌ Failed to answer call:', error);
      setIsConnecting(false);
      stopCall();
      throw error;
    }
  }, [createPeerConnection, initializeLocalStream]);

  /**
   * Handle received answer (caller side)
   */
  const handleAnswer = useCallback(async (answer: RTCSessionDescriptionInit): Promise<void> => {
    try {
      console.log('📞 Handling answer, peer connection exists:', !!peerConnectionRef.current);
      const pc = peerConnectionRef.current;
      if (!pc) {
        console.log('❌ No peer connection - current state:', {
          hasLocalStream: !!localStreamRef.current,
          isConnecting,
          isConnected,
          stackTrace: new Error().stack
        });
        throw new Error('No peer connection');
      }

      await pc.setRemoteDescription(new RTCSessionDescription(answer));
      console.log('✅ Answer received and set - remote description:', {
        type: answer.type,
        sdpLength: answer.sdp?.length || 0
      });
    } catch (error: any) {
      console.error('❌ Failed to handle answer:', error);
      throw error;
    }
  }, [isConnecting, isConnected]);

  /**
   * Handle ICE candidate
   */
  const handleIceCandidate = useCallback(async (candidate: RTCIceCandidateInit): Promise<void> => {
    try {
      const pc = peerConnectionRef.current;
      if (!pc) {
        console.warn('⚠️ No peer connection for ICE candidate');
        return;
      }

      // Log raw remote candidate string for detailed debugging
      const candString = candidate.candidate || '';
      console.log('[REMOTE CANDIDATE]', candString);

      // Parse candidate details
      const parts = candString.split(' ');
      const candidateType = parts[7] || 'unknown'; // e.g., 'host', 'srflx', 'relay'
      const protocol = parts[2]?.toUpperCase() || 'UNKNOWN'; // 'UDP' or 'TCP'
      const address = parts[4] || 'unknown';
      const port = parts[5] || 'unknown';

      console.log('🧊 Received remote ICE candidate:', {
        type: candidateType,
        protocol: protocol,
        address: address,
        port: port
      });

      if (candidateType === 'relay') {
        console.log('✅ Remote peer has RELAY candidate - TURN working on their side');
      }

      await pc.addIceCandidate(new RTCIceCandidate(candidate));
      console.log('🧊 ICE candidate added successfully');
    } catch (error: any) {
      console.error('❌ Failed to add ICE candidate:', error, candidate);
    }
  }, []);

  /**
   * Toggle video
   */
  const toggleVideo = useCallback((recipientId?: string, threadId?: string) => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
        
        // Notify remote peer about video state change
        if (recipientId && threadId) {
          socketService.sendVideoMuteStatus({
            to: recipientId,
            threadId,
            isMuted: !videoTrack.enabled
          });
        }
        
        console.log(`📹 Video ${videoTrack.enabled ? 'enabled' : 'disabled'}`);
      }
    }
  }, []);

  /**
   * Toggle audio
   */
  const toggleAudio = useCallback((recipientId?: string, threadId?: string) => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
        
        // Notify remote peer about audio state change
        if (recipientId && threadId) {
          socketService.sendAudioMuteStatus({
            to: recipientId,
            threadId,
            isMuted: !audioTrack.enabled
          });
        }
        
        console.log(`🎤 Audio ${audioTrack.enabled ? 'enabled' : 'disabled'}`);
      }
    }
  }, []);

  /**
   * Stop call and cleanup
   */
  const stopCall = useCallback((shouldNotifyRemote: boolean = false) => {
    console.log('📴 Stopping call...', {
      hasLocalStream: !!localStreamRef.current,
      hasPeerConnection: !!peerConnectionRef.current,
      isConnecting,
      isConnected,
      shouldNotifyRemote,
      stackTrace: new Error().stack
    });

    // Notify remote peer that call is ending
    if (shouldNotifyRemote && currentRecipientId && currentThreadId) {
      console.log('📞 Notifying remote peer about call end');
      socketService.endCall({
        to: currentRecipientId,
        threadId: currentThreadId
      });
    }

    // Stop all tracks in local stream
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track: MediaStreamTrack) => {
        console.log('⏹️ Stopping track:', { kind: track.kind, readyState: track.readyState });
        track.stop();
      });
      localStreamRef.current = null;
      setLocalStream(null);
    }

    // Close peer connection
    if (peerConnectionRef.current) {
      console.log('🔌 Closing peer connection, state:', peerConnectionRef.current.connectionState);
      peerConnectionRef.current.close();
      console.log('🔌 Setting peerConnectionRef to null');
      peerConnectionRef.current = null;
    }

    // Clear remote stream
    setRemoteStream(null);
    setIsConnecting(false);
    setIsConnected(false);
    setIsVideoEnabled(true);
    setIsAudioEnabled(true);
    setRemoteAudioEnabled(true);
    setRemoteVideoEnabled(true);
    setCurrentThreadId(null);
    setCurrentRecipientId(null);

    options.onCallEnded?.();
  }, [options, isConnecting, isConnected, currentRecipientId, currentThreadId]);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      // Cleanup function for unmount only
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track: MediaStreamTrack) => {
          track.stop();
        });
        localStreamRef.current = null;
      }

      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
        peerConnectionRef.current = null;
      }
    };
  }, []); // No dependencies to prevent running on stopCall changes

  // Setup socket listeners for remote mute/unmute events
  useEffect(() => {
    const handleAudioMuteStatus = (data: { from: string; isMuted: boolean; threadId: string }) => {
      console.log('🔇 Remote audio mute status:', data);
      setRemoteAudioEnabled(!data.isMuted);
    };

    const handleVideoMuteStatus = (data: { from: string; isMuted: boolean; threadId: string }) => {
      console.log('📹 Remote video mute status:', data);
      setRemoteVideoEnabled(!data.isMuted);
    };

    const handleCallEnded = (data: { from: string; threadId: string }) => {
      console.log('📞 Remote peer ended the call:', data);
      toast.info('Call ended by remote peer');
      stopCall(false); // Don't notify back to avoid loop
    };

    socketService.on('audioMuteStatus', handleAudioMuteStatus);
    socketService.on('videoMuteStatus', handleVideoMuteStatus);
    socketService.on('endCall', handleCallEnded);

    return () => {
      socketService.off('audioMuteStatus', handleAudioMuteStatus);
      socketService.off('videoMuteStatus', handleVideoMuteStatus);
      socketService.off('endCall', handleCallEnded);
    };
  }, [stopCall]);

  return {
    localStream,
    remoteStream,
    isVideoEnabled,
    isAudioEnabled,
    isConnecting,
    isConnected,
    remoteAudioEnabled,
    remoteVideoEnabled,
    currentThreadId,
    currentRecipientId,
    startCall,
    answerCall,
    handleAnswer,
    handleIceCandidate,
    toggleVideo,
    toggleAudio,
    stopCall,
    setRemoteAudioEnabled,
    setRemoteVideoEnabled
  };
}

