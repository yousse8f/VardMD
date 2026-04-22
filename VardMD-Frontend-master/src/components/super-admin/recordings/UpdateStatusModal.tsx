import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { useUpdateRecordingStatus } from "../../../hooks/api/useRecordings";
import type { RecordingStatus } from "../../../types/recordings";
import { Loader2 } from "lucide-react";

interface UpdateStatusModalProps {
  recordingId: string;
  recordingName?: string;
  currentStatus?: RecordingStatus;
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const statusOptions: { value: RecordingStatus; label: string }[] = [
  { value: "Complete", label: "Complete" },
  { value: "InProgress", label: "In Progress" },
  { value: "FlaggedQA", label: "Flagged for QA" },
  { value: "Processing", label: "Processing" },
  { value: "Failed", label: "Failed" },
  { value: "Archived", label: "Archived" },
];

export function UpdateStatusModal({
  recordingId,
  recordingName,
  currentStatus,
  open,
  onClose,
  onSuccess,
}: UpdateStatusModalProps) {
  const [status, setStatus] = useState<RecordingStatus>(currentStatus || "Complete");
  const [notes, setNotes] = useState("");

  const updateStatus = useUpdateRecordingStatus();

  const handleSubmit = async () => {
    try {
      await updateStatus.mutateAsync({
        recordingId,
        status: {
          status,
          notes: notes.trim() || undefined,
        },
      });
      onSuccess?.();
      onClose();
      // Reset form
      setNotes("");
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Update Recording Status</DialogTitle>
          <DialogDescription>
            {recordingName ? `Update status for: ${recordingName}` : `Update status for recording ID: ${recordingId}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Status Select */}
          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select value={status} onValueChange={(value) => setStatus(value as RecordingStatus)}>
              <SelectTrigger id="status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any notes about this status change..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose} disabled={updateStatus.isPending}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={updateStatus.isPending}>
              {updateStatus.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Status
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

