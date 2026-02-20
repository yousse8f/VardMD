import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { toast } from "sonner@2.0.3";
import { Stethoscope } from "lucide-react";

interface AddClinicalNoteModalProps {
  open: boolean;
  onClose: () => void;
  patientId: string;
}

export function AddClinicalNoteModal({ open, onClose, patientId }: AddClinicalNoteModalProps) {
  const [formData, setFormData] = useState({
    complaint: '',
    examination: '',
    assessment: '',
    plan: '',
    administration: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.complaint || !formData.examination || !formData.assessment || !formData.plan) {
      toast.error('Please fill in all required sections (C, E, A, P)');
      return;
    }

    console.log('Saving clinical note (CEAPA):', { ...formData, patientId });
    
    toast.success('Clinical note saved successfully');
    onClose();
    setFormData({
      complaint: '',
      examination: '',
      assessment: '',
      plan: '',
      administration: ''
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Stethoscope className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle>Add Clinical Note (CEAPA)</DialogTitle>
              <DialogDescription>
                Document Chief Complaint, Examination, Assessment, Plan, and Administration
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Chief Complaint */}
          <div>
            <Label htmlFor="complaint" className="flex items-center space-x-2">
              <span>Chief Complaint *</span>
              <span className="text-xs text-muted-foreground font-normal">(C)</span>
            </Label>
            <Textarea
              id="complaint"
              value={formData.complaint}
              onChange={(e) => setFormData({ ...formData, complaint: e.target.value })}
              placeholder="Patient's primary reason for visit, symptoms, onset, duration..."
              rows={3}
              required
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Example: "Severe headache and fever for 3 days, intermittent, 7/10 severity"
            </p>
          </div>

          {/* Examination */}
          <div>
            <Label htmlFor="examination" className="flex items-center space-x-2">
              <span>Examination Findings *</span>
              <span className="text-xs text-muted-foreground font-normal">(E)</span>
            </Label>
            <Textarea
              id="examination"
              value={formData.examination}
              onChange={(e) => setFormData({ ...formData, examination: e.target.value })}
              placeholder="Physical examination findings, vital signs, system reviews..."
              rows={4}
              required
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Example: "BP: 128/82 mmHg, Temp: 38.2°C, Pulse: 78 bpm. Patient alert and oriented. No neck stiffness. Chest clear."
            </p>
          </div>

          {/* Assessment */}
          <div>
            <Label htmlFor="assessment" className="flex items-center space-x-2">
              <span>Assessment/Diagnosis *</span>
              <span className="text-xs text-muted-foreground font-normal">(A)</span>
            </Label>
            <Textarea
              id="assessment"
              value={formData.assessment}
              onChange={(e) => setFormData({ ...formData, assessment: e.target.value })}
              placeholder="Clinical assessment, differential diagnoses, working diagnosis..."
              rows={3}
              required
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Example: "Suspected viral infection with fever. Rule out malaria and typhoid. Hypertension (controlled)."
            </p>
          </div>

          {/* Plan */}
          <div>
            <Label htmlFor="plan" className="flex items-center space-x-2">
              <span>Plan *</span>
              <span className="text-xs text-muted-foreground font-normal">(P)</span>
            </Label>
            <Textarea
              id="plan"
              value={formData.plan}
              onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
              placeholder="Treatment plan, investigations ordered, referrals, follow-up..."
              rows={4}
              required
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Example: "Order FBC and malaria parasite test. Start Paracetamol 500mg TDS. Hydration. RTC in 3 days or if symptoms worsen."
            </p>
          </div>

          {/* Administration */}
          <div>
            <Label htmlFor="administration" className="flex items-center space-x-2">
              <span>Administration</span>
              <span className="text-xs text-muted-foreground font-normal">(A)</span>
            </Label>
            <Textarea
              id="administration"
              value={formData.administration}
              onChange={(e) => setFormData({ ...formData, administration: e.target.value })}
              placeholder="Medications administered, procedures performed, patient education..."
              rows={3}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Example: "Paracetamol 500mg administered. Patient counseled on medication adherence and warning signs. Lab forms given."
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
            <h5 className="font-medium text-blue-900 dark:text-blue-200 mb-2">CEAPA Documentation Guide</h5>
            <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
              <li><strong>C</strong> - Chief Complaint: Patient's presenting problem</li>
              <li><strong>E</strong> - Examination: Objective findings from physical exam</li>
              <li><strong>A</strong> - Assessment: Your clinical impression/diagnosis</li>
              <li><strong>P</strong> - Plan: Treatment, tests, referrals, follow-up</li>
              <li><strong>A</strong> - Administration: What was done during this visit</li>
            </ul>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Clinical Note</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
