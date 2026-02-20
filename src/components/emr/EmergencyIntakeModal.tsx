import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Camera, Fingerprint, AlertTriangle, User, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { PhotoUploadModal } from "./PhotoUploadModal";

interface EmergencyIntakeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEmergencyCreated: (tempId: string, patientData: EmergencyPatientData) => void;
}

export interface EmergencyPatientData {
  tempId: string;
  name: string;
  estimatedAge?: string;
  sex: string;
  arrivalMode: string;
  incidentType: string;
  guardianContact: string;
  photo?: string;
  biometricCaptured: boolean;
  arrivalTime: string;
}

export function EmergencyIntakeModal({ open, onOpenChange, onEmergencyCreated }: EmergencyIntakeModalProps) {
  const [formData, setFormData] = useState<Partial<EmergencyPatientData>>({
    name: '',
    estimatedAge: '',
    sex: '',
    arrivalMode: '',
    incidentType: '',
    guardianContact: '',
    photo: '',
    biometricCaptured: false
  });

  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [biometricCaptured, setBiometricCaptured] = useState(false);
  const [arrivalTime] = useState(new Date());

  const handlePhotoUploaded = (photoUrl: string) => {
    setFormData(prev => ({ ...prev, photo: photoUrl }));
  };

  const handleBiometricCapture = () => {
    // Simulate biometric capture
    setTimeout(() => {
      setBiometricCaptured(true);
      setFormData(prev => ({ ...prev, biometricCaptured: true }));
      toast.success("Fingerprint captured successfully!");
    }, 1500);
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.name || !formData.sex || 
        !formData.arrivalMode || !formData.incidentType) {
      toast.error("Please complete all required fields");
      return;
    }

    // Generate temporary ID
    const tempId = `TEMP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, '0')}`;
    
    const emergencyData: EmergencyPatientData = {
      tempId,
      name: formData.name!,
      estimatedAge: formData.estimatedAge || undefined,
      sex: formData.sex!,
      arrivalMode: formData.arrivalMode!,
      incidentType: formData.incidentType!,
      guardianContact: formData.guardianContact || '',
      photo: formData.photo,
      biometricCaptured: biometricCaptured,
      arrivalTime: arrivalTime.toISOString()
    };

    // Show success modal
    toast.success(
      <div>
        <p className="font-medium">✅ Temporary Record Created</p>
        <p className="text-sm text-muted-foreground mt-1">{tempId}</p>
        <p className="text-sm text-primary mt-2">Proceed to Triage</p>
      </div>,
      { duration: 4000 }
    );

    onEmergencyCreated(tempId, emergencyData);
    
    // Reset form
    setFormData({
      name: '',
      estimatedAge: '',
      sex: '',
      arrivalMode: '',
      incidentType: '',
      guardianContact: '',
      photo: '',
      biometricCaptured: false
    });
    setBiometricCaptured(false);
    onOpenChange(false);
  };

  const getElapsedTime = () => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - arrivalTime.getTime()) / 1000 / 60);
    return `${diff} min${diff !== 1 ? 's' : ''}`;
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <AlertTriangle className="h-6 w-6 text-red-500 animate-pulse" />
              🚨 Emergency Intake
            </DialogTitle>
            <DialogDescription>
              Quick patient onboarding without full registration
            </DialogDescription>
          </DialogHeader>
          
          {/* Timer Badge - Outside DialogHeader */}
          <div className="flex justify-end -mt-2 mb-2">
            <div className="flex items-center gap-1 text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-1 rounded">
              <Clock className="h-3 w-3" />
              Timer: {getElapsedTime()}
            </div>
          </div>

          <div className="space-y-4 py-4">
            {/* Main Form - 2 Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name or Unknown */}
              <div>
                <Label htmlFor="name">Patient Name / Identity *</Label>
                <Select 
                  value={formData.name} 
                  onValueChange={(value) => setFormData({...formData, name: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select or enter name" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Unknown Male">Unknown Male</SelectItem>
                    <SelectItem value="Unknown Female">Unknown Female</SelectItem>
                    <SelectItem value="custom">Enter Custom Name</SelectItem>
                  </SelectContent>
                </Select>
                {formData.name === 'custom' && (
                  <Input
                    className="mt-2"
                    placeholder="Enter patient name if known"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                )}
              </div>

              {/* Estimated Age */}
              <div>
                <Label htmlFor="age">Estimated Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="e.g., 35 (optional)"
                  value={formData.estimatedAge}
                  onChange={(e) => setFormData({...formData, estimatedAge: e.target.value})}
                />
                <p className="text-xs text-muted-foreground mt-1">Years (optional if unknown)</p>
              </div>

              {/* Sex */}
              <div>
                <Label htmlFor="sex">Sex *</Label>
                <Select 
                  value={formData.sex} 
                  onValueChange={(value) => setFormData({...formData, sex: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select sex" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Arrival Mode */}
              <div>
                <Label htmlFor="arrivalMode">Arrival Mode *</Label>
                <Select 
                  value={formData.arrivalMode} 
                  onValueChange={(value) => setFormData({...formData, arrivalMode: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="How did patient arrive?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ambulance">🚑 Ambulance</SelectItem>
                    <SelectItem value="Walk-in">🚶 Walk-in</SelectItem>
                    <SelectItem value="Police">🚓 Police</SelectItem>
                    <SelectItem value="Family">👨‍👩‍👧 Family</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Incident Type */}
              <div>
                <Label htmlFor="incidentType">Incident Type *</Label>
                <Select 
                  value={formData.incidentType} 
                  onValueChange={(value) => setFormData({...formData, incidentType: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Type of emergency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Accident">🚗 Accident</SelectItem>
                    <SelectItem value="Collapse">💔 Collapse</SelectItem>
                    <SelectItem value="Burn">🔥 Burn</SelectItem>
                    <SelectItem value="Assault">🤕 Assault</SelectItem>
                    <SelectItem value="Poisoning">☠️ Poisoning</SelectItem>
                    <SelectItem value="Cardiac">❤️ Cardiac Event</SelectItem>
                    <SelectItem value="Respiratory">🫁 Respiratory Distress</SelectItem>
                    <SelectItem value="Trauma">🩹 Trauma</SelectItem>
                    <SelectItem value="Other">Other Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Guardian / Contact */}
              <div>
                <Label htmlFor="guardian">Guardian / Contact Person</Label>
                <Input
                  id="guardian"
                  placeholder="e.g., Name & Phone (Optional)"
                  value={formData.guardianContact}
                  onChange={(e) => setFormData({...formData, guardianContact: e.target.value})}
                />
                <p className="text-xs text-muted-foreground mt-1">Optional</p>
              </div>
            </div>

            {/* Photo and Biometric Capture */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setShowPhotoUpload(true)}
                type="button"
              >
                <Camera className="h-4 w-4 mr-2" />
                {formData.photo ? 'Change Photo' : 'Capture / Upload Photo'}
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleBiometricCapture}
                disabled={biometricCaptured}
                type="button"
              >
                {biometricCaptured ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2 text-success" />
                    Biometric Captured
                  </>
                ) : (
                  <>
                    <Fingerprint className="h-4 w-4 mr-2" />
                    Capture Biometric
                  </>
                )}
              </Button>
            </div>

            {/* Photo Preview */}
            {formData.photo && (
              <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <img
                  src={formData.photo}
                  alt="Emergency patient"
                  className="h-16 w-16 rounded-full object-cover border-2 border-primary"
                />
                <div>
                  <p className="text-sm font-medium">Photo captured successfully</p>
                  <p className="text-xs text-muted-foreground">Click "Change Photo" to update</p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Actions */}
          <div className="flex gap-3 pt-4 border-t sticky bottom-0 bg-background">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Save & Send to Triage
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Photo Upload Modal */}
      <PhotoUploadModal
        open={showPhotoUpload}
        onOpenChange={setShowPhotoUpload}
        onPhotoUploaded={handlePhotoUploaded}
        currentPhoto={formData.photo}
        patientName={formData.name || 'Emergency Patient'}
      />
    </>
  );
}
