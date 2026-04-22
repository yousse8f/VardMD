import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { toast } from "sonner@2.0.3";
import { Plus, X } from "lucide-react";

interface AddTreatmentPlanModalProps {
  open: boolean;
  onClose: () => void;
  patientId: string;
}

export function AddTreatmentPlanModal({ open, onClose, patientId }: AddTreatmentPlanModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    condition: '',
    status: 'ongoing',
    notes: ''
  });
  const [medications, setMedications] = useState<string[]>(['']);

  const addMedication = () => setMedications([...medications, '']);
  const removeMedication = (index: number) => setMedications(medications.filter((_, i) => i !== index));
  const updateMedication = (index: number, value: string) => {
    const updated = [...medications];
    updated[index] = value;
    setMedications(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.condition) {
      toast.error('Please fill in all required fields');
      return;
    }
    console.log('Saving treatment plan:', { ...formData, medications: medications.filter(m => m), patientId });
    toast.success('Treatment plan added successfully');
    onClose();
    setFormData({ title: '', condition: '', status: 'ongoing', notes: '' });
    setMedications(['']);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Treatment Plan</DialogTitle>
          <DialogDescription>Create a new treatment plan for the patient</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Plan Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Hypertension Management Plan"
              required
            />
          </div>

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
            <Label htmlFor="status">Status *</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="discontinued">Discontinued</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Medications</Label>
              <Button type="button" variant="outline" size="sm" onClick={addMedication}>
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {medications.map((med, index) => (
                <div key={index} className="flex space-x-2">
                  <Input
                    value={med}
                    onChange={(e) => updateMedication(index, e.target.value)}
                    placeholder="e.g., Losartan 50mg daily"
                  />
                  {medications.length > 1 && (
                    <Button type="button" variant="ghost" size="sm" onClick={() => removeMedication(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Clinical Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Treatment Plan</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
