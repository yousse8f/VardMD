import {
  AlertCircle,
  Download,
  Loader2,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useDownloadRecording } from "../../../hooks/api/useRecordings";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import { Slider } from "../../ui/slider";

interface VideoPlayerProps {
  playbackUrl: string;
  recordingId: string;
  recordingName?: string;
  duration?: number; // in seconds
  mimeType?: string; // MIME type for better browser compatibility
}

/**
 * Format seconds to MM:SS or HH:MM:SS
 */
function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return "0:00";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function VideoPlayer({
  playbackUrl,
  recordingId,
  recordingName,
  duration,
  mimeType = 'video/webm', // Default to WebM
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPiP, setIsPiP] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showControls, setShowControls] = useState(true);
  const [isSeeking, setIsSeeking] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [videoMetadata, setVideoMetadata] = useState<{
    hasAudio: boolean;
    hasVideo: boolean;
    codec?: string;
  } | null>(null);
  const [isIncomplete, setIsIncomplete] = useState(false);

  const downloadRecording = useDownloadRecording();

  // ✅ STEP 3: Check browser compatibility
  const isPiPSupported = "pictureInPictureEnabled" in document;
  
  // Check MIME type support
  const checkMimeTypeSupport = (type: string): boolean => {
    const video = document.createElement('video');
    const canPlay = video.canPlayType(type);
    return canPlay === 'probably' || canPlay === 'maybe';
  };
  
  const [browserSupport, setBrowserSupport] = useState({
    webm: checkMimeTypeSupport('video/webm'),
    mp4: checkMimeTypeSupport('video/mp4'),
    webmVP8: checkMimeTypeSupport('video/webm; codecs="vp8, opus"'),
    webmVP9: checkMimeTypeSupport('video/webm; codecs="vp9, opus"'),
  });
  
  // Detect MIME type from URL or use provided
  const detectedMimeType = playbackUrl.includes('.mp4') ? 'video/mp4' : 
                           playbackUrl.includes('.webm') ? 'video/webm' : 
                           mimeType;

  // Update current time
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (!isSeeking && video.readyState >= 2) {
        // readyState 2 = HAVE_CURRENT_DATA, ensures video is ready
        setCurrentTime(video.currentTime);
      }
    };

    const handleLoadedMetadata = () => {
      if (video.duration && isFinite(video.duration)) {
        setVideoDuration(video.duration);
      }
      
      // ✅ STEP 2: Extract video metadata
      const hasAudio = video.audioTracks?.length > 0 || video.mozHasAudio || Boolean((video as any).webkitAudioDecodedByteCount);
      const hasVideo = video.videoTracks?.length > 0 || video.videoWidth > 0;
      
      setVideoMetadata({
        hasAudio,
        hasVideo,
        codec: video.canPlayType('video/webm') || video.canPlayType('video/mp4')
      });
      
      console.log('📊 Video Metadata:', {
        duration: video.duration,
        hasAudio,
        hasVideo,
        width: video.videoWidth,
        height: video.videoHeight,
        readyState: video.readyState
      });
      
      setIsLoading(false);
      setError(null);
    };

    const handleLoadedData = () => {
      setIsLoading(false);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleCanPlayThrough = () => {
      setIsLoading(false);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handlePlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleSeeking = () => {
      setIsSeeking(true);
    };

    const handleSeeked = () => {
      setIsSeeking(false);
      // Update current time after seek is complete
      if (video.readyState >= 2) {
        setCurrentTime(video.currentTime);
      }
    };

    const handleError = (e: Event) => {
      setIsLoading(false);
      const videoElement = e.target as HTMLVideoElement;
      const error = videoElement.error;

      // ✅ STEP 4: Enhanced error handling with specific messages
      if (error) {
        console.error("Video Playback Error:", {
          code: error.code,
          message: error.message,
          url: videoElement.src,
          readyState: videoElement.readyState,
          networkState: videoElement.networkState
        });

        // Error Code 1 = MEDIA_ERR_ABORTED
        if (error.code === 1) {
          toast.error("Video loading was aborted. Please try again.", { duration: 5000 });
          setError("Video loading was aborted");
          return;
        }

        // Error Code 2 = MEDIA_ERR_NETWORK
        if (error.code === 2) {
          toast.error("Network error while loading video. Check your connection.", { duration: 5000 });
          setError("Network error - Please check your connection");
          return;
        }

        // Error Code 3 = MEDIA_ERR_DECODE (Incomplete/Corrupted file)
        if (error.code === 3) {
          console.warn("Video decode error (likely incomplete/corrupted file):", error.message);
          setIsIncomplete(true);
          toast.warning("Video file may be incomplete. Playback will stop at the last valid frame.", {
            duration: 7000,
          });
          setIsPlaying(false);
          return; // Don't show full error screen for incomplete videos
        }

        // Error Code 4 = MEDIA_ERR_SRC_NOT_SUPPORTED
        if (error.code === 4) {
          toast.error("Video format not supported by your browser. Try a different browser.", { duration: 7000 });
          setError("Video format not supported - Try Chrome or Firefox");
          return;
        }

        // Generic error
        const errorMessage = `Error ${error.code}: ${error.message || "Unknown error"}`;
        setError(`${errorMessage}. Please try again.`);
      } else {
        setError("Failed to load video. Please try again.");
      }
      
      setIsPlaying(false);
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("canplaythrough", handleCanPlayThrough);
    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("seeking", handleSeeking);
    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("error", handleError);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("canplaythrough", handleCanPlayThrough);
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("seeking", handleSeeking);
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("error", handleError);
    };
  }, [isSeeking]);

  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Handle PiP changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnterPiP = () => {
      setIsPiP(true);
    };

    const handleLeavePiP = () => {
      setIsPiP(false);
    };

    video.addEventListener("enterpictureinpicture", handleEnterPiP);
    video.addEventListener("leavepictureinpicture", handleLeavePiP);

    return () => {
      video.removeEventListener("enterpictureinpicture", handleEnterPiP);
      video.removeEventListener("leavepictureinpicture", handleLeavePiP);
    };
  }, []);

  // Define callback functions first
  const togglePlayPause = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch((err) => {
        console.error("Error playing video:", err);
        setError("Failed to play video. Please try again.");
      });
    } else {
      video.pause();
    }
  }, []);

  const seek = useCallback((seconds: number) => {
    const video = videoRef.current;
    if (!video || !video.readyState) return;

    // Wait for metadata if not loaded
    if (video.readyState < 2) {
      video.addEventListener(
        "loadedmetadata",
        () => {
          const newTime = Math.max(
            0,
            Math.min(video.duration || 0, video.currentTime + seconds)
          );
          video.currentTime = newTime;
        },
        { once: true }
      );
      return;
    }

    const newTime = Math.max(
      0,
      Math.min(video.duration || 0, video.currentTime + seconds)
    );
    video.currentTime = newTime;
  }, []);

  const seekToPercentage = useCallback((percentage: number) => {
    const video = videoRef.current;
    if (!video) return;

    // Wait for metadata if not loaded
    if (!video.duration || !isFinite(video.duration)) {
      video.addEventListener(
        "loadedmetadata",
        () => {
          if (video.duration && isFinite(video.duration)) {
            const newTime = video.duration * percentage;
            video.currentTime = newTime;
          }
        },
        { once: true }
      );
      return;
    }

    const newTime = video.duration * percentage;
    video.currentTime = newTime;
  }, []);

  const handleSeek = useCallback((value: number[]) => {
    const video = videoRef.current;
    if (!video) return;

    const newTime = value[0];

    // Update UI immediately for responsive feel
    setCurrentTime(newTime);

    // Wait for metadata if not loaded
    if (!video.duration || !isFinite(video.duration)) {
      video.addEventListener(
        "loadedmetadata",
        () => {
          if (video.duration && isFinite(video.duration)) {
            const clampedTime = Math.max(0, Math.min(video.duration, newTime));
            video.currentTime = clampedTime;
          }
        },
        { once: true }
      );
      return;
    }

    // Clamp the time to valid range and seek
    const clampedTime = Math.max(0, Math.min(video.duration, newTime));
    video.currentTime = clampedTime;
    // The seeked event will update the final position
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handleVolumeChange = useCallback((value: number[]) => {
    const newVolume = value[0] / 100;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
      toast.error("Failed to toggle fullscreen");
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Exit fullscreen error:", err);
    }
  }, []);

  // Auto-hide controls
  useEffect(() => {
    if (!isPlaying) {
      setShowControls(true);
      return;
    }

    setShowControls(true);
    const timeout = setTimeout(() => {
      setShowControls(false);
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const video = videoRef.current;
      if (!video) return;

      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return;
      }

      switch (e.key) {
        case " ":
          e.preventDefault();
          togglePlayPause();
          break;
        case "ArrowLeft":
          e.preventDefault();
          seek(-10);
          break;
        case "ArrowRight":
          e.preventDefault();
          seek(10);
          break;
        case "ArrowUp":
          e.preventDefault();
          setVolume((prev) => Math.min(1, prev + 0.1));
          break;
        case "ArrowDown":
          e.preventDefault();
          setVolume((prev) => Math.max(0, prev - 0.1));
          break;
        case "m":
        case "M":
          e.preventDefault();
          toggleMute();
          break;
        case "f":
        case "F":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "Escape":
          if (isFullscreen) {
            exitFullscreen();
          }
          break;
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
          e.preventDefault();
          const percentage = parseInt(e.key) / 10;
          seekToPercentage(percentage);
          break;
        case "0":
          e.preventDefault();
          seekToPercentage(1);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    togglePlayPause,
    seek,
    seekToPercentage,
    toggleMute,
    toggleFullscreen,
    exitFullscreen,
    isFullscreen,
  ]);

  // Update video volume
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Update playback speed
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  const togglePiP = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !isPiPSupported) return;

    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch (err) {
      console.error("PiP error:", err);
      toast.error("Picture-in-Picture is not supported or failed");
    }
  }, [isPiPSupported]);

  const handleDownload = useCallback(() => {
    downloadRecording.mutate(recordingId, {
      onSuccess: () => {
        toast.success("Download started");
      },
      onError: (error: any) => {
        toast.error(error?.message || "Failed to download recording");
      },
    });
  }, [recordingId, downloadRecording]);

  const handleMouseMove = useCallback(() => {
    setShowControls(true);
  }, []);

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <p className="text-destructive font-medium">{error}</p>
            <Button onClick={() => window.location.reload()} variant="outline">
              Reload
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full overflow-hidden">
      <CardContent className="p-0">
        <div
          ref={containerRef}
          className="relative bg-black rounded-lg overflow-hidden group"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            if (isPlaying) {
              setTimeout(() => {
                setShowControls(false);
              }, 3000);
            }
          }}
        >
          {/* Video Element with MIME type */}
          <video
            ref={videoRef}
            src={playbackUrl}
            type={detectedMimeType}
            className="w-full aspect-video object-contain"
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            crossOrigin="anonymous"
          />
          
          {/* Browser compatibility info (hidden, for debugging) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="absolute bottom-20 left-2 text-xs text-white/50 bg-black/50 px-2 py-1 rounded">
              {detectedMimeType} | WebM: {browserSupport.webm ? '✓' : '✗'} | MP4: {browserSupport.mp4 ? '✓' : '✗'}
            </div>
          )}

          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <Loader2 className="h-8 w-8 text-white animate-spin" />
            </div>
          )}

          {/* ✅ STEP 5: Incomplete Video Warning Banner */}
          {isIncomplete && (
            <div className="absolute top-12 left-0 right-0 mx-4 bg-yellow-500/90 text-black px-4 py-2 rounded-lg flex items-center gap-2 z-10">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm font-medium">
                ⚠️ This video file is incomplete. Playback will stop at the last valid frame.
              </span>
            </div>
          )}

          {/* Controls Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
              showControls ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Top Controls Bar */}
            <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
              <div className="text-white font-medium text-sm truncate">
                {recordingName || "Recording"}
              </div>
              <div className="flex items-center gap-2">
                {/* Subtitles Toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20"
                  onClick={() => setShowSubtitles(!showSubtitles)}
                  title="Toggle Subtitles"
                >
                  <Subtitles className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                variant="ghost"
                size="icon"
                className="h-16 w-16 rounded-full bg-black/50 text-white hover:bg-black/70"
                onClick={togglePlayPause}
              >
                {isPlaying ? (
                  <Pause className="h-8 w-8" />
                ) : (
                  <Play className="h-8 w-8 ml-1" />
                )}
              </Button>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
              {/* Progress Bar */}
              <div className="space-y-1">
                <Slider
                  value={[currentTime]}
                  max={videoDuration || duration || 100}
                  step={0.1}
                  onValueChange={handleSeek}
                  className="w-full cursor-pointer"
                />
                <div className="flex items-center justify-between text-xs text-white/80">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(videoDuration || duration || 0)}</span>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Play/Pause */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={togglePlayPause}
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5" />
                    )}
                  </Button>

                  {/* Skip Backward */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={() => seek(-10)}
                    title="Skip backward 10s"
                  >
                    <SkipBack className="h-5 w-5" />
                  </Button>

                  {/* Skip Forward */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={() => seek(10)}
                    title="Skip forward 10s"
                  >
                    <SkipForward className="h-5 w-5" />
                  </Button>

                  {/* Volume Control */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20"
                      onClick={toggleMute}
                      title={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-5 w-5" />
                      ) : (
                        <Volume2 className="h-5 w-5" />
                      )}
                    </Button>
                    <div className="w-24">
                      <Slider
                        value={[volume * 100]}
                        max={100}
                        step={1}
                        onValueChange={handleVolumeChange}
                        className="cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Time Display */}
                  <div className="text-white text-sm ml-2">
                    {formatTime(currentTime)} /{" "}
                    {formatTime(videoDuration || duration || 0)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Playback Speed */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                      >
                        {playbackSpeed}x
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Playback Speed</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {PLAYBACK_SPEEDS.map((speed) => (
                        <DropdownMenuItem
                          key={speed}
                          onClick={() => setPlaybackSpeed(speed)}
                        >
                          {speed}x{playbackSpeed === speed && " ✓"}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Quality (placeholder for future) */}
                  <DropdownMenu
                    open={showQualityMenu}
                    onOpenChange={setShowQualityMenu}
                  >
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                        title="Quality"
                      >
                        <Settings className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Quality</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem disabled>Auto</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Picture-in-Picture */}
                  {isPiPSupported && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20"
                      onClick={togglePiP}
                      title="Picture-in-Picture"
                    >
                      <PictureInPicture className="h-5 w-5" />
                    </Button>
                  )}

                  {/* Download */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={handleDownload}
                    disabled={downloadRecording.isPending}
                    title="Download"
                  >
                    {downloadRecording.isPending ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Download className="h-5 w-5" />
                    )}
                  </Button>

                  {/* Fullscreen */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={toggleFullscreen}
                    title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                  >
                    {isFullscreen ? (
                      <Minimize className="h-5 w-5" />
                    ) : (
                      <Maximize className="h-5 w-5" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
