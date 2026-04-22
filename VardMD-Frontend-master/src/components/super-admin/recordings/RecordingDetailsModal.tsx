import { useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  Calendar,
  Clock,
  Download,
  FileText,
  Play,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import {
  recordingQueryKeys,
  useDownloadRecording,
  useRecordingDetails,
} from "../../../hooks/api/useRecordings";
import { LoadingSpinner } from "../../LoadingSpinner";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { QCReviewModal } from "./QCReviewModal";
import { UpdateStatusModal } from "./UpdateStatusModal";
import { VideoPlayer } from "./VideoPlayer";

interface RecordingDetailsModalProps {
  recordingId: string;
  open: boolean;
  onClose: () => void;
}

/**
 * Format bytes to human readable format
 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

/**
 * Format seconds to MM:SS
 */
function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Safely format a date string, handling invalid dates
 */
function formatDate(dateString: string | null | undefined): string {
  if (!dateString) {
    return "N/A";
  }

  try {
    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "N/A";
    }
    return date.toLocaleString();
  } catch (error) {
    console.error("Error formatting date:", dateString, error);
    return "N/A";
  }
}

export function RecordingDetailsModal({
  recordingId,
  open,
  onClose,
}: RecordingDetailsModalProps) {
  const queryClient = useQueryClient();
  const { data: recording, isLoading } = useRecordingDetails(recordingId);
  const downloadRecording = useDownloadRecording();

  const [showQCModal, setShowQCModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);

  const handleDownload = () => {
    downloadRecording.mutate(recordingId);
  };

  // ✅ Use direct URL via recording.fileUrl (Simple & Reliable)
  const videoUrl = recording?.fileUrl;

  const handlePlay = () => {
    if (videoUrl) {
      setShowVideoPlayer(true);
    }
  };

  if (isLoading) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl">
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!recording) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl">
          <div className="text-center py-12 text-muted-foreground">
            Recording not found
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const handleClose = () => {
    setShowVideoPlayer(false);
    onClose();
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent
          className={
            showVideoPlayer
              ? "max-w-6xl max-h-[95vh]"
              : "max-w-3xl max-h-[90vh]"
          }
          style={{ overflow: showVideoPlayer ? "hidden" : "auto" }}
        >
          <DialogHeader>
            <DialogTitle>Recording Details</DialogTitle>
            <DialogDescription>ID: {recording.id}</DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Video Player */}
            {showVideoPlayer && videoUrl && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 z-10 bg-background/80 hover:bg-background"
                  onClick={() => setShowVideoPlayer(false)}
                  title="Close Player"
                >
                  <X className="h-4 w-4" />
                </Button>
                <VideoPlayer
                  playbackUrl={videoUrl}
                  recordingId={recordingId}
                  recordingName={recording.fileName}
                  duration={recording.duration}
                />
              </div>
            )}
            {/* Recording Info Card */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">File Name</p>
                    <p className="font-medium">{recording.fileName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge
                      variant={
                        recording.status === "Complete"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {recording.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {formatDuration(recording.duration)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">File Size</p>
                    <p className="font-medium flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      {formatBytes(recording.fileSize)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Created At</p>
                    <p className="font-medium flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(recording.createdAt)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Uploaded At</p>
                    <p className="font-medium flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(recording.uploadedAt)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Provider & Patient Info */}
            {(recording.providerName || recording.patientName) && (
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Session Participants
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {recording.providerName && (
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Provider
                        </p>
                        <p className="font-medium">{recording.providerName}</p>
                        {recording.providerRole && (
                          <p className="text-xs text-muted-foreground">
                            {recording.providerRole}
                          </p>
                        )}
                      </div>
                    )}
                    {recording.patientName && (
                      <div>
                        <p className="text-sm text-muted-foreground">Patient</p>
                        <p className="font-medium">{recording.patientName}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* QC Review Info */}
            {recording.qcReview && (
              <Card>
                <CardContent className="pt-6 space-y-2">
                  <h3 className="font-semibold">QC Review</h3>
                  <div className="space-y-1">
                    <p className="text-sm">
                      <span className="text-muted-foreground">Score: </span>
                      <span className="font-medium">
                        {recording.qcReview.score}/5
                      </span>
                    </p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Comments: </span>
                      {recording.qcReview.comments}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Reviewed by {recording.qcReview.reviewedBy} on{" "}
                      {formatDate(recording.qcReview.reviewedAt)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Flagged for QA */}
            {recording.flaggedForQA && (
              <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-100">
                    <AlertCircle className="h-4 w-4" />
                    <p className="font-semibold">Flagged for QA</p>
                  </div>
                  {recording.flaggedAt && (
                    <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
                      Flagged on {formatDate(recording.flaggedAt)}
                      {recording.flaggedBy && ` by ${recording.flaggedBy}`}
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t">
              {videoUrl && (
                <Button
                  onClick={handlePlay}
                  variant={showVideoPlayer ? "secondary" : "default"}
                  disabled={!videoUrl}
                >
                  <Play className="h-4 w-4 mr-2" />
                  {showVideoPlayer ? "Playing..." : "Play Recording"}
                </Button>
              )}
              {!showVideoPlayer && (
                <>
                  <Button
                    onClick={handleDownload}
                    variant="outline"
                    disabled={downloadRecording.isPending}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {downloadRecording.isPending
                      ? "Downloading..."
                      : "Download"}
                  </Button>
                  <Button
                    onClick={() => setShowQCModal(true)}
                    variant="outline"
                  >
                    Submit QC Review
                  </Button>
                  <Button
                    onClick={() => setShowStatusModal(true)}
                    variant="outline"
                  >
                    Update Status
                  </Button>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* QC Review Modal */}
      {showQCModal && (
        <QCReviewModal
          recordingId={recordingId}
          recordingName={recording.fileName}
          open={showQCModal}
          onClose={() => setShowQCModal(false)}
          onSuccess={() => {
            // Refetch recording details
            queryClient.invalidateQueries({
              queryKey: recordingQueryKeys.detail(recordingId),
            });
            queryClient.invalidateQueries({
              queryKey: recordingQueryKeys.lists(),
            });
          }}
        />
      )}

      {/* Update Status Modal */}
      {showStatusModal && (
        <UpdateStatusModal
          recordingId={recordingId}
          recordingName={recording.fileName}
          currentStatus={recording.status}
          open={showStatusModal}
          onClose={() => setShowStatusModal(false)}
          onSuccess={() => {
            // Refetch recording details
            queryClient.invalidateQueries({
              queryKey: recordingQueryKeys.detail(recordingId),
            });
            queryClient.invalidateQueries({
              queryKey: recordingQueryKeys.lists(),
            });
          }}
        />
      )}
    </>
  );
}
