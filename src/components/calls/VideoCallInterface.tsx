import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Repeat,
  Loader2
} from 'lucide-react';
import { CallType } from '../../types/calls';
import { PatientChatInterfaceVideo } from '../patient/PatientChatInterfaceVideo';

interface VideoCallInterfaceProps {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  remoteVideoEnabled?: boolean;
  remoteAudioEnabled?: boolean;
  isConnecting: boolean;
  isConnected: boolean;
  callType: CallType;
  remoteName?: string;
  remoteRole?: string;
  onToggleVideo: () => void;
  onToggleAudio: () => void;
  onEndCall: () => void;
}

export function VideoCallInterface({
  localStream,
  remoteStream,
  isVideoEnabled,
  isAudioEnabled,
  remoteVideoEnabled = true,
  remoteAudioEnabled = true,
  isConnecting,
  isConnected,
  callType,
  remoteName = 'Other User',
  remoteRole = 'User',
  onToggleVideo,
  onToggleAudio,
  onEndCall,
}: VideoCallInterfaceProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const remoteAudioRef = useRef<HTMLAudioElement>(null);
  const pipContainerRef = useRef<HTMLDivElement>(null);

  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [viewMode, setViewMode] = useState<'remote-main' | 'local-main'>('remote-main');
  const [isDragging, setIsDragging] = useState(false);
  const [pipPosition, setPipPosition] = useState<{ x: number | null, y: number | null }>({ x: null, y: null });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [videoDebug, setVideoDebug] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const addVideoDebug = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setVideoDebug(prev => [...prev.slice(-9), `[${timestamp}] ${msg}`]);
    console.log(`[VIDEO DEBUG] ${msg}`);
  };

  // Setup local video stream with immediate display
  useEffect(() => {
    const localVideo = localVideoRef.current;
    if (!localVideo) return;

    if (localStream) {
      console.log('📹 Setting local video stream');
      addVideoDebug(`Local stream set (${localStream.getTracks().length} tracks)`);

      // Clear previous stream
      if (localVideo.srcObject) {
        localVideo.srcObject = null;
        addVideoDebug('Cleared previous local stream');
      }

      localVideo.srcObject = localStream;
      addVideoDebug('Local video srcObject assigned');

      // Force play immediately
      localVideo.play().catch(e => {
        console.warn('Local video autoplay prevented:', e);
        addVideoDebug(`Local autoplay prevented: ${e.message}`);
        // Try again with user interaction
        setTimeout(() => localVideo.play().catch(() => { }), 100);
      });

      // Add event handlers for debugging
      localVideo.onloadedmetadata = () => {
        console.log('✅ Local video metadata loaded');
        addVideoDebug(`Local metadata loaded (${localVideo.videoWidth}x${localVideo.videoHeight})`);
        localVideo.play().catch(() => { });
      };

      localVideo.onplay = () => {
        console.log('✅ Local video playing');
        addVideoDebug('Local video PLAYING ✓');
      };

      localVideo.onerror = (e) => {
        console.error('❌ Local video error:', e);
        addVideoDebug(`Local video ERROR: ${e}`);
      };
    } else {
      // Cleanup when stream is removed
      if (localVideo.srcObject) {
        localVideo.srcObject = null;
        addVideoDebug('Local stream removed');
      }
    }

    return () => {
      if (localVideo.srcObject) {
        localVideo.srcObject = null;
      }
    };
  }, [localStream, isVideoEnabled, viewMode]);

  // Setup remote video stream with immediate display
  useEffect(() => {
    const remoteVideo = remoteVideoRef.current;
    if (!remoteVideo) return;

    if (remoteStream) {
      console.log('📺 Setting remote video stream');
      addVideoDebug(`Remote stream set (${remoteStream.getTracks().length} tracks)`);
      remoteStream.getTracks().forEach(t => {
        addVideoDebug(`  - ${t.kind} track: ${t.readyState}`);
      });

      // Clear previous stream
      if (remoteVideo.srcObject) {
        remoteVideo.srcObject = null;
        addVideoDebug('Cleared previous remote stream');
      }

      remoteVideo.srcObject = remoteStream;
      addVideoDebug('Remote video srcObject assigned');

      // Force play immediately - critical for instant display
      remoteVideo.play().catch(e => {
        console.warn('Remote video autoplay prevented:', e);
        addVideoDebug(`Remote autoplay prevented: ${e.message}`);
        // Try multiple times to ensure it plays
        const retryPlay = setInterval(() => {
          remoteVideo.play()
            .then(() => {
              clearInterval(retryPlay);
              console.log('✅ Remote video playing after retry');
              addVideoDebug('Remote video playing after retry ✓');
            })
            .catch(() => { });
        }, 100);

        setTimeout(() => clearInterval(retryPlay), 3000);
      });

      // Add event handlers for debugging
      remoteVideo.onloadedmetadata = () => {
        console.log('✅ Remote video metadata loaded');
        addVideoDebug(`Remote metadata loaded (${remoteVideo.videoWidth}x${remoteVideo.videoHeight})`);
        remoteVideo.play().catch(() => { });
      };

      remoteVideo.onplay = () => {
        console.log('✅ Remote video playing');
        addVideoDebug('Remote video PLAYING ✓✓✓');
      };

      remoteVideo.onerror = (e) => {
        console.error('❌ Remote video error:', e);
        addVideoDebug(`Remote video ERROR: ${e}`);
      };

      remoteVideo.onloadstart = () => {
        console.log('📺 Remote video loading...');
        addVideoDebug('Remote video loading...');
      };

      remoteVideo.oncanplay = () => {
        console.log('✅ Remote video can play');
        addVideoDebug('Remote video CAN PLAY ✓');
      };
    } else {
      // Cleanup when stream is removed
      if (remoteVideo.srcObject) {
        remoteVideo.srcObject = null;
        addVideoDebug('Remote stream removed');
      }
    }

    return () => {
      if (remoteVideo.srcObject) {
        remoteVideo.srcObject = null;
      }
    };
  }, [remoteStream, remoteVideoEnabled, viewMode]);

  // Setup remote audio stream
  useEffect(() => {
    const remoteAudio = remoteAudioRef.current;
    if (!remoteAudio) return;

    if (remoteStream) {
      console.log('🔊 Setting up remote audio stream');

      if (remoteAudio.srcObject) {
        remoteAudio.srcObject = null;
      }

      remoteAudio.srcObject = remoteStream;
      remoteAudio.volume = isSpeakerOn ? 1 : 0;

      // Force play immediately
      remoteAudio.play().catch(e => {
        console.warn('Remote audio autoplay prevented:', e);
        setTimeout(() => remoteAudio.play().catch(() => { }), 100);
      });

      remoteAudio.onerror = (error) => {
        console.error('❌ Remote audio element error:', error);
      };
    } else {
      if (remoteAudio.srcObject) {
        remoteAudio.srcObject = null;
      }
    }

    return () => {
      if (remoteAudio.srcObject) {
        remoteAudio.srcObject = null;
      }
    };
  }, [remoteStream, isSpeakerOn]);

  // Call duration timer
  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(() => {
      setCallDuration((prev: number) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isConnected]);

  // Format call duration
  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Swap view mode
  const swapView = () => {
    setViewMode(prev => prev === 'remote-main' ? 'local-main' : 'remote-main');
  };

  // Handle PiP dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pipContainerRef.current) return;

    setIsDragging(true);
    const rect = pipContainerRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current || !pipContainerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const pipRect = pipContainerRef.current.getBoundingClientRect();

    let newX = e.clientX - containerRect.left - dragOffset.x;
    let newY = e.clientY - containerRect.top - dragOffset.y;

    // Constrain to container bounds, leaving space for controls at the bottom and header at the top
    const bottomConstraint = 100; // Space for call controls
    const topConstraint = 60;    // Space for header
    const sideConstraint = 8;    // Margin from sides

    newX = Math.max(sideConstraint, Math.min(newX, containerRect.width - pipRect.width - sideConstraint));
    newY = Math.max(topConstraint, Math.min(newY, containerRect.height - pipRect.height - bottomConstraint));

    setPipPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  // Main video content
  const mainVideoContent = viewMode === 'remote-main' ? (
    <>
      {remoteStream && callType === 'video' && remoteVideoEnabled ? (
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-center text-white">
          {isConnecting ? (
            <div className="flex flex-col items-center">
              <Loader2 className="w-16 h-16 animate-spin mb-4" />
              <p className="text-xl">Connecting...</p>
            </div>
          ) : (
            <>
              <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                {!remoteVideoEnabled && remoteStream ? (
                  <VideoOff className="w-16 h-16" />
                ) : (
                  <span className="text-4xl font-bold">
                    {remoteName.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <p className="text-xl font-medium">{remoteName}</p>
              <p className="text-gray-400 mt-2">
                {!remoteStream
                  ? 'Waiting for connection...'
                  : !remoteVideoEnabled
                    ? 'Camera is off'
                    : callType === 'audio'
                      ? 'Audio call'
                      : 'No video'}
              </p>
              {!remoteAudioEnabled && remoteStream && (
                <div className="flex items-center justify-center gap-2 mt-4 text-red-400">
                  <MicOff className="w-5 h-5" />
                  <span>Microphone is muted</span>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  ) : (
    <>
      {localStream && isVideoEnabled ? (
        <video
          ref={localVideoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover transform scale-x-[-1]"
        />
      ) : (
        <div className="text-center text-white">
          <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <VideoOff className="w-16 h-16" />
          </div>
          <p className="text-xl font-medium">Camera Off</p>
        </div>
      )}
    </>
  );

  // PiP video content
  const pipVideoContent = viewMode === 'remote-main' ? (
    <>
      {localStream && isVideoEnabled ? (
        <video
          ref={localVideoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover transform scale-x-[-1]"
        />
      ) : (
        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
          <div className="text-center text-white">
            <VideoOff className="w-8 h-8 mx-auto mb-2" />
            <p className="text-xs">Camera Off</p>
          </div>
        </div>
      )}
    </>
  ) : (
    <>
      {remoteStream && callType === 'video' && remoteVideoEnabled ? (
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
          <div className="text-center text-white text-xs">
            {!remoteVideoEnabled && remoteStream ? (
              <VideoOff className="w-6 h-6 mx-auto" />
            ) : (
              remoteName.charAt(0).toUpperCase()
            )}
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-gray-900">


      {/* Left: Video Call Screen */}
      <div
        ref={containerRef}
        className="w-full md:w-3/4 flex-[3] md:flex-none md:h-full p-1 flex flex-col relative"
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/70 to-transparent p-2 md:p-4 flex items-center justify-between">
          <div>
            <h3 className="text-white font-medium">{remoteName}</h3>
            <p className="text-gray-300 text-sm">{remoteRole}</p>
          </div>
          <div className="flex gap-2">
            {isConnecting && <Badge>Connecting...</Badge>}
            {isConnected && <Badge>{formatDuration(callDuration)}</Badge>}
          </div>
        </div>

        {/* Main Video */}
        <div className="flex-1 w-full h-full flex items-center justify-center bg-gray-800 rounded-lg overflow-hidden">
          {mainVideoContent}
        </div>

        {/* Picture-in-Picture */}
        {callType === 'video' && (
          <Card
            ref={pipContainerRef}
            className={`absolute w-32 h-32 md:w-60 md:h-60 border-2 border-white/30 shadow-2xl cursor-move z-50 rounded-2xl overflow-hidden bg-gray-900/50 backdrop-blur-sm transition-all ${isDragging ? 'scale-105 shadow-primary/40 ring-2 ring-primary' : ''
              }`}
            style={{
              left: pipPosition.x !== null ? pipPosition.x : 'auto',
              top: pipPosition.y !== null ? pipPosition.y : 'auto',
              right: pipPosition.x !== null ? 'auto' : '1.5rem',
              bottom: pipPosition.y !== null ? 'auto' : '8.5rem',
            }}
            onMouseDown={handleMouseDown}
          >
            {pipVideoContent}
          </Card>
        )}

        {/* Call Controls */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/70 to-transparent p-2 md:p-4 flex justify-center gap-2 md:gap-4">
          {/* Audio Toggle */}
          <Button
            variant={isAudioEnabled ? 'secondary' : 'destructive'}
            size="lg"
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full ${isAudioEnabled ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
            onClick={onToggleAudio}
            title={isAudioEnabled ? 'Mute microphone' : 'Unmute microphone'}
          >
            {isAudioEnabled ? <Mic className="h-5 w-5 md:h-6 md:w-6" /> : <MicOff className="h-5 w-5 md:h-6 md:w-6" />}
          </Button>
          {/* Video Toggle */}
          {callType === 'video' && (
            <Button
              variant={isVideoEnabled ? 'secondary' : 'destructive'}
              size="lg"
              className={`w-12 h-12 md:w-14 md:h-14 rounded-full ${isVideoEnabled ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
              onClick={onToggleVideo}
              title={isVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
            >
              {isVideoEnabled ? <Video className="h-5 w-5 md:h-6 md:w-6 overflow-hi" /> : <VideoOff className="h-5 w-5 md:h-6 md:w-6" />}
            </Button>
          )}
          {/* End Call */}
          <Button
            variant="destructive"
            size="lg"
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-red-500 hover:bg-red-600"
            onClick={onEndCall}
            title="End call"
          >
            <PhoneOff className="h-6 w-6 md:h-7 md:w-7" />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full ${isSpeakerOn ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            title={isSpeakerOn ? 'Mute speaker' : 'Unmute speaker'}
          >
            {isSpeakerOn ? <Volume2 className="h-5 w-5 md:h-6 md:w-6" /> : <VolumeX className="h-5 w-5 md:h-6 md:w-6" />}
          </Button>
        </div>
        {/* Hidden remote audio element */}
        <audio ref={remoteAudioRef} className="hidden" />
      </div>

      {/* Right:  Chat Interface Video */}

      <div className="w-full md:w-1/4 flex-1 md:flex-none md:h-full p-1">
        <div className="w-full h-full rounded-lg overflow-hidden shadow-lg bg-gray-800">
          <PatientChatInterfaceVideo />
        </div>
      </div>
    </div>

  );
}
