import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { toast } from "sonner@2.0.3";

interface AddDiagnosisModalProps {
  open: boolean;
  onClose: () => void;
  patientId: string;
}

export function AddDiagnosisModal({ open, onClose, patientId }: AddDiagnosisModalProps) {
  const [formData, setFormData] = useState({
    condition: '',
    icdCode: '',
    status: 'active',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.condition) {
      toast.error('Please enter a condition');
      return;
    }

    console.log('Saving diagnosis:', { ...formData, patientId });
    toast.success('Diagnosis added successfully');
    onClose();
    setFormData({ condition: '', icdCode: '', status: 'active', notes: '' });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Diagnosis</DialogTitle>
          <DialogDescription>Record a new diagnosis for the patient</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="condition">Condition *</Label>
            <Input
              id="condition"
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              placeholder="e.g., Essential Hypertension"
              required
            />
          </div>

          <div>
            <Label htmlFor="icdCode">ICD-10 Code</Label>
            <Input
              id="icdCode"
              value={formData.icdCode}
              onChange={(e) => setFormData({ ...formData, icdCode: e.target.value })}
              placeholder="e.g., I10"
            />
          </div>

          <div>
            <Label htmlFor="status">Status *</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="chronic">Chronic</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="notes">Clinical Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Diagnosis</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
