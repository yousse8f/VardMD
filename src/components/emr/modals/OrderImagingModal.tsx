import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { toast } from "sonner@2.0.3";
import { ScanLine } from "lucide-react";

interface OrderImagingModalProps {
  open: boolean;
  onClose: () => void;
  patientId?: string;
}

export function OrderImagingModal({ open, onClose, patientId = '' }: OrderImagingModalProps) {
  const [formData, setFormData] = useState({
    patientId: patientId,
    patientName: '',
    imagingType: '',
    studyArea: '',
    priority: 'Routine',
    clinicalInfo: '',
    specialInstructions: '',
    contrast: 'No'
  });

  // Imaging modalities
  const imagingTypes = [
    { value: 'x-ray', label: 'X-Ray (Radiography)' },
    { value: 'ultrasound', label: 'Ultrasound' },
    { value: 'ct-scan', label: 'CT Scan (Computed Tomography)' },
    { value: 'mri', label: 'MRI (Magnetic Resonance Imaging)' },
    { value: 'mammography', label: 'Mammography' },
    { value: 'fluoroscopy', label: 'Fluoroscopy' }
  ];

  // Study areas by modality
  const studyAreas: Record<string, string[]> = {
    'x-ray': ['Chest', 'Abdomen', 'Spine (Cervical/Thoracic/Lumbar)', 'Extremities (Arms/Legs)', 'Pelvis', 'Skull'],
    'ultrasound': ['Abdomen', 'Pelvis', 'Obstetric', 'Breast', 'Thyroid', 'Scrotal', 'Musculoskeletal', 'Vascular'],
    'ct-scan': ['Head/Brain', 'Chest', 'Abdomen & Pelvis', 'Spine', 'Extremities', 'Angiography'],
    'mri': ['Brain', 'Spine', 'Musculoskeletal', 'Abdomen', 'Pelvis', 'Cardiac'],
    'mammography': ['Bilateral Mammogram', 'Unilateral Mammogram'],
    'fluoroscopy': ['Barium Swallow', 'Barium Meal', 'Barium Enema']
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.imagingType || !formData.studyArea || !formData.clinicalInfo) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!patientId && !formData.patientId) {
      toast.error('Please provide patient information');
      return;
    }

    console.log('Ordering imaging study:', { ...formData, patientId: patientId || formData.patientId });
    
    toast.success('Imaging study order placed successfully');
    onClose();
    setFormData({
      patientId: patientId,
      patientName: '',
      imagingType: '',
      studyArea: '',
      priority: 'Routine',
      clinicalInfo: '',
      specialInstructions: '',
      contrast: 'No'
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-purple-100 dark:bg-purple-950/30 rounded-lg">
              <ScanLine className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <DialogTitle>Order Imaging Study</DialogTitle>
              <DialogDescription>Request ultrasound or other imaging procedures</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Selection (if not pre-selected) */}
          {!patientId && (
            <>
              <div>
                <Label htmlFor="patientId">Patient ID *</Label>
                <Input
                  id="patientId"
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  placeholder="e.g., PT-2024-0234"
                  required
                />
              </div>
              <div>
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  placeholder="Enter patient name"
                  required
                />
              </div>
            </>
          )}

          {/* Imaging Type */}
          <div>
            <Label htmlFor="imagingType">Imaging Modality *</Label>
            <Select 
              value={formData.imagingType} 
              onValueChange={(value) => setFormData({ ...formData, imagingType: value, studyArea: '' })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select imaging type" />
              </SelectTrigger>
              <SelectContent>
                {imagingTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Study Area */}
          {formData.imagingType && (
            <div>
              <Label htmlFor="studyArea">Study Area *</Label>
              <Select 
                value={formData.studyArea} 
                onValueChange={(value) => setFormData({ ...formData, studyArea: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select study area" />
                </SelectTrigger>
                <SelectContent>
                  {studyAreas[formData.imagingType]?.map((area) => (
                    <SelectItem key={area} value={area}>
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Priority */}
          <div>
            <Label htmlFor="priority">Priority *</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Routine">Routine</SelectItem>
                <SelectItem value="Urgent">Urgent</SelectItem>
                <SelectItem value="STAT">STAT (Immediate)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Contrast Requirement (for CT/MRI) */}
          {(formData.imagingType === 'ct-scan' || formData.imagingType === 'mri') && (
            <div>
              <Label>Contrast Required</Label>
              <RadioGroup 
                value={formData.contrast} 
                onValueChange={(value) => setFormData({ ...formData, contrast: value })}
                className="flex space-x-4 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="No" id="no-contrast" />
                  <Label htmlFor="no-contrast" className="cursor-pointer">No</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Yes" id="yes-contrast" />
                  <Label htmlFor="yes-contrast" className="cursor-pointer">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Both" id="both-contrast" />
                  <Label htmlFor="both-contrast" className="cursor-pointer">With & Without</Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Clinical Information */}
          <div>
            <Label htmlFor="clinicalInfo">Clinical Information *</Label>
            <Textarea
              id="clinicalInfo"
              value={formData.clinicalInfo}
              onChange={(e) => setFormData({ ...formData, clinicalInfo: e.target.value })}
              placeholder="Clinical indication, symptoms, suspected diagnosis, relevant history..."
              rows={3}
              required
            />
          </div>

          {/* Special Instructions */}
          <div>
            <Label htmlFor="specialInstructions">Special Instructions</Label>
            <Textarea
              id="specialInstructions"
              value={formData.specialInstructions}
              onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
              placeholder="Special positioning, specific views needed, patient preparation requirements..."
              rows={2}
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
            <p className="text-sm text-blue-900 dark:text-blue-200">
              <strong>Note:</strong> Patient should be informed about any preparation requirements 
              (e.g., fasting for certain procedures, arrival time, what to bring).
            </p>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Place Imaging Order</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
