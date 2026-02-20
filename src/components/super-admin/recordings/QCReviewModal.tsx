import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Slider } from "../../ui/slider";
import { useSubmitQCReview } from "../../../hooks/api/useRecordings";
import { Loader2 } from "lucide-react";

interface QCReviewModalProps {
  recordingId: string;
  recordingName?: string;
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function QCReviewModal({
  recordingId,
  recordingName,
  open,
  onClose,
  onSuccess,
}: QCReviewModalProps) {
  const [score, setScore] = useState(5);
  const [comments, setComments] = useState("");
  const [reviewedBy, setReviewedBy] = useState("");

  const submitQCReview = useSubmitQCReview();

  const handleSubmit = async () => {
    if (!comments.trim()) {
      return;
    }

    try {
      await submitQCReview.mutateAsync({
        recordingId,
        review: {
          score,
          comments,
          reviewedBy: reviewedBy || "Super Admin",
        },
      });
      onSuccess?.();
      onClose();
      // Reset form
      setScore(5);
      setComments("");
      setReviewedBy("");
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Submit QC Review</DialogTitle>
          <DialogDescription>
            {recordingName ? `Review recording: ${recordingName}` : `Review recording ID: ${recordingId}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Score Slider */}
          <div className="space-y-2">
            <Label htmlFor="score">
              Quality Score: {score}/5
            </Label>
            <Slider
              id="score"
              min={1}
              max={5}
              step={1}
              value={[score]}
              onValueChange={(value) => setScore(value[0])}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Poor</span>
              <span>Excellent</span>
            </div>
          </div>

          {/* Comments */}
          <div className="space-y-2">
            <Label htmlFor="comments">Comments *</Label>
            <Textarea
              id="comments"
              placeholder="Enter your review comments..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>

          {/* Reviewed By */}
          <div className="space-y-2">
            <Label htmlFor="reviewedBy">Reviewed By</Label>
            <input
              id="reviewedBy"
              type="text"
              placeholder="Your name or ID"
              value={reviewedBy}
              onChange={(e) => setReviewedBy(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose} disabled={submitQCReview.isPending}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!comments.trim() || submitQCReview.isPending}
            >
              {submitQCReview.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Review
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

