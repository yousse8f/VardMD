import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { toast } from "sonner@2.0.3";

interface AddVitalsModalProps {
  open: boolean;
  onClose: () => void;
  patientId: string;
}

export function AddVitalsModal({ open, onClose, patientId }: AddVitalsModalProps) {
  const [formData, setFormData] = useState({
    systolic: '',
    diastolic: '',
    pulse: '',
    temperature: '',
    o2Saturation: '',
    weight: '',
    height: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.systolic || !formData.diastolic || !formData.pulse || !formData.temperature || !formData.o2Saturation) {
      toast.error('Please fill in all required vital signs');
      return;
    }

    const bloodPressure = `${formData.systolic}/${formData.diastolic}`;
    console.log('Saving vitals:', { 
      bloodPressure,
      pulse: parseInt(formData.pulse),
      temperature: parseFloat(formData.temperature),
      o2Saturation: parseInt(formData.o2Saturation),
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      height: formData.height ? parseFloat(formData.height) : undefined,
      notes: formData.notes,
      patientId 
    });
    
    toast.success('Vitals recorded successfully');
    onClose();
    setFormData({
      systolic: '',
      diastolic: '',
      pulse: '',
      temperature: '',
      o2Saturation: '',
      weight: '',
      height: '',
      notes: ''
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Record Vital Signs</DialogTitle>
          <DialogDescription>Record patient vital signs</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Blood Pressure */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="systolic">Systolic BP (mmHg) *</Label>
              <Input
                id="systolic"
                type="number"
                value={formData.systolic}
                onChange={(e) => setFormData({ ...formData, systolic: e.target.value })}
                placeholder="120"
                required
              />
            </div>
            <div>
              <Label htmlFor="diastolic">Diastolic BP (mmHg) *</Label>
              <Input
                id="diastolic"
                type="number"
                value={formData.diastolic}
                onChange={(e) => setFormData({ ...formData, diastolic: e.target.value })}
                placeholder="80"
                required
              />
            </div>
          </div>

          {/* Pulse and Temperature */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pulse">Pulse (bpm) *</Label>
              <Input
                id="pulse"
                type="number"
                value={formData.pulse}
                onChange={(e) => setFormData({ ...formData, pulse: e.target.value })}
                placeholder="72"
                required
              />
            </div>
            <div>
              <Label htmlFor="temperature">Temperature (°C) *</Label>
              <Input
                id="temperature"
                type="number"
                step="0.1"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                placeholder="36.8"
                required
              />
            </div>
          </div>

          {/* O2 Saturation */}
          <div>
            <Label htmlFor="o2Saturation">Oxygen Saturation (%) *</Label>
            <Input
              id="o2Saturation"
              type="number"
              value={formData.o2Saturation}
              onChange={(e) => setFormData({ ...formData, o2Saturation: e.target.value })}
              placeholder="98"
              required
            />
          </div>

          {/* Weight and Height (Optional) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                placeholder="70.5"
              />
            </div>
            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                placeholder="175"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Clinical Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional observations or notes..."
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Record Vitals</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}