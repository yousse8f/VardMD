import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { toast } from "sonner@2.0.3";
import { AlertTriangle } from "lucide-react";

interface AddAllergyModalProps {
  open: boolean;
  onClose: () => void;
  patientId: string;
}

export function AddAllergyModal({ open, onClose, patientId }: AddAllergyModalProps) {
  const [formData, setFormData] = useState({
    allergen: '',
    reaction: '',
    severity: 'moderate',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.allergen || !formData.reaction) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In production, this would make an API call
    console.log('Saving allergy:', {
      ...formData,
      patientId
    });

    toast.success('Allergy record added successfully');
    onClose();
    
    // Reset form
    setFormData({
      allergen: '',
      reaction: '',
      severity: 'moderate',
      notes: ''
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <DialogTitle>Add Allergy Record</DialogTitle>
          </div>
          <DialogDescription>
            Record a new allergy for the patient
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Allergen */}
          <div>
            <Label htmlFor="allergen">Allergen *</Label>
            <Input
              id="allergen"
              value={formData.allergen}
              onChange={(e) => setFormData({ ...formData, allergen: e.target.value })}
              placeholder="e.g., Penicillin, Peanuts, Latex"
              required
            />
          </div>

          {/* Reaction */}
          <div>
            <Label htmlFor="reaction">Reaction *</Label>
            <Input
              id="reaction"
              value={formData.reaction}
              onChange={(e) => setFormData({ ...formData, reaction: e.target.value })}
              placeholder="e.g., Rash, difficulty breathing, hives"
              required
            />
          </div>

          {/* Severity */}
          <div>
            <Label htmlFor="severity">Severity *</Label>
            <Select 
              value={formData.severity} 
              onValueChange={(value) => setFormData({ ...formData, severity: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mild">Mild</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="severe">Severe</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Clinical Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional information, precautions, or instructions..."
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Save Allergy
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
