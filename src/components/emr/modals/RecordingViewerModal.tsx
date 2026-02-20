import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { Slider } from "../../ui/slider";
import { Badge } from "../../ui/badge";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Volume2,
  VolumeX,
  Clock
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface RecordingViewerModalProps {
  appointmentId: string;
  patientName: string;
  consultationDate: string;
  duration: number;
  onClose: () => void;
}

export function RecordingViewerModal({
  appointmentId,
  patientName,
  consultationDate,
  duration,
  onClose
}: RecordingViewerModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      toast.info('Playing recording...');
    }
  };

  const handleDownload = () => {
    toast.success('Downloading recording...');
  };

  const skipBackward = () => {
    setCurrentTime(Math.max(0, currentTime - 10));
  };

  const skipForward = () => {
    setCurrentTime(Math.min(duration * 60, currentTime + 10));
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Consultation Recording</DialogTitle>
          <DialogDescription>
            Recording for {patientName} - {new Date(consultationDate).toLocaleDateString()}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Recording Info */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{appointmentId}</p>
                  <p className="text-sm text-muted-foreground">{patientName}</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {duration} minutes
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audio Player Visualization */}
          <div className="relative h-24 bg-muted rounded-lg flex items-center justify-center">
            <div className="flex items-end gap-1 h-16">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full transition-all ${
                    isPlaying 
                      ? 'bg-primary animate-pulse' 
                      : 'bg-primary/50'
                  }`}
                  style={{
                    height: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.05}s`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <Slider
              value={[currentTime]}
              max={duration * 60}
              step={1}
              onValueChange={(value) => setCurrentTime(value[0])}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration * 60)}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={skipBackward}>
                <SkipBack className="h-4 w-4" />
              </Button>
              
              <Button size="lg" onClick={togglePlayPause} className="h-12 w-12 rounded-full">
                {isPlaying ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6 ml-1" />
                )}
              </Button>
              
              <Button variant="outline" size="sm" onClick={skipForward}>
                <SkipForward className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-4">
              {/* Volume Control */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </Button>
                <Slider
                  value={[isMuted ? 0 : volume]}
                  max={100}
                  step={1}
                  onValueChange={(value) => {
                    setVolume(value[0]);
                    setIsMuted(value[0] === 0);
                  }}
                  className="w-24"
                />
              </div>

              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* Recording Notes */}
          <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-900 dark:text-amber-100">
              <strong>Note:</strong> This recording is confidential and for medical purposes only. 
              Unauthorized sharing or distribution is prohibited.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
