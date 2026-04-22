import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Search, 
  User, 
  Pill, 
  AlertTriangle, 
  Clock, 
  Zap, 
  Package, 
  Calendar, 
  FileText,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Patient {
  id: string;
  name: string;
  mrn: string;
  ward: string;
  bed: string;
  age: number;
  weight: number;
}

interface Prescription {
  id: string;
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  prescribedBy: string;
  prescribedAt: string;
}

interface MedicationRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (requestData: any) => void;
  isLoading?: boolean;
}

export function MedicationRequestModal({ isOpen, onClose, onSubmit, isLoading = false }: MedicationRequestModalProps) {
  const [step, setStep] = useState<'patient' | 'prescription' | 'details' | 'review'>('patient');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [patientSearch, setPatientSearch] = useState('');
  const [formData, setFormData] = useState({
    quantity: '',
    priority: 'routine' as 'stat' | 'urgent' | 'routine',
    notes: '',
    urgencyReason: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock patients data
  const mockPatients: Patient[] = [
    {
      id: 'PAT-001',
      name: 'Chioma Okoro',
      mrn: 'MRN-001234',
      ward: 'Medical Ward A',
      bed: 'A12',
      age: 34,
      weight: 65
    },
    {
      id: 'PAT-002',
      name: 'Ahmed Bello',
      mrn: 'MRN-001235',
      ward: 'Surgical Ward B',
      bed: 'B08',
      age: 45,
      weight: 78
    },
    {
      id: 'PAT-003',
      name: 'Kemi Adeyemi',
      mrn: 'MRN-001236',
      ward: 'ICU',
      bed: 'ICU-05',
      age: 28,
      weight: 58
    },
    {
      id: 'PAT-004',
      name: 'Ibrahim Hassan',
      mrn: 'MRN-001237',
      ward: 'Medical Ward A',
      bed: 'A15',
      age: 52,
      weight: 85
    }
  ];

  // Mock prescriptions for selected patient
  const mockPrescriptions: Record<string, Prescription[]> = {
    'PAT-001': [
      {
        id: 'RX-2025-0456',
        drugName: 'Paracetamol 500mg',
        dosage: '2 tablets',
        frequency: 'TID',
        duration: '5 days',
        prescribedBy: 'Dr. Adebayo Ogundimu',
        prescribedAt: '2025-09-11 08:00'
      },
      {
        id: 'RX-2025-0457',
        drugName: 'Amoxicillin 250mg',
        dosage: '1 capsule',
        frequency: 'QID',
        duration: '7 days',
        prescribedBy: 'Dr. Adebayo Ogundimu',
        prescribedAt: '2025-09-11 08:05'
      }
    ],
    'PAT-002': [
      {
        id: 'RX-2025-0458',
        drugName: 'Ibuprofen 400mg',
        dosage: '1 tablet',
        frequency: 'BID',
        duration: '3 days',
        prescribedBy: 'Dr. Fatima Hassan',
        prescribedAt: '2025-09-11 07:30'
      }
    ],
    'PAT-003': [
      {
        id: 'RX-2025-0459',
        drugName: 'Morphine 10mg/ml',
        dosage: '5mg',
        frequency: 'PRN',
        duration: 'As needed',
        prescribedBy: 'Dr. Emeka Okafor',
        prescribedAt: '2025-09-11 06:45'
      }
    ]
  };

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
    patient.mrn.toLowerCase().includes(patientSearch.toLowerCase()) ||
    patient.ward.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Zap className="h-4 w-4 text-red-500" />;
      case 'urgent':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      default:
        return <Clock className="h-4 w-4 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'stat':
        return 'destructive';
      case 'urgent':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const validateCurrentStep = () => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 'patient':
        if (!selectedPatient) newErrors.patient = 'Please select a patient';
        break;
      case 'prescription':
        if (!selectedPrescription) newErrors.prescription = 'Please select a prescription';
        break;
      case 'details':
        if (!formData.quantity) newErrors.quantity = 'Quantity is required';
        if (isNaN(Number(formData.quantity)) || Number(formData.quantity) <= 0) {
          newErrors.quantity = 'Please enter a valid quantity';
        }
        if ((formData.priority === 'stat' || formData.priority === 'urgent') && !formData.urgencyReason.trim()) {
          newErrors.urgencyReason = 'Please provide a reason for urgent/STAT priority';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;

    const stepOrder = ['patient', 'prescription', 'details', 'review'];
    const currentIndex = stepOrder.indexOf(step);
    if (currentIndex < stepOrder.length - 1) {
      setStep(stepOrder[currentIndex + 1] as any);
    }
  };

  const handlePrevious = () => {
    const stepOrder = ['patient', 'prescription', 'details', 'review'];
    const currentIndex = stepOrder.indexOf(step);
    if (currentIndex > 0) {
      setStep(stepOrder[currentIndex - 1] as any);
    }
  };

  const handleSubmit = () => {
    if (!selectedPatient || !selectedPrescription) return;

    const requestData = {
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      patientMrn: selectedPatient.mrn,
      ward: selectedPatient.ward,
      bed: selectedPatient.bed,
      prescriptionId: selectedPrescription.id,
      drugName: selectedPrescription.drugName,
      dosage: selectedPrescription.dosage + ' ' + selectedPrescription.frequency,
      quantity: Number(formData.quantity),
      priority: formData.priority,
      notes: formData.notes || (formData.urgencyReason ? `Priority reason: ${formData.urgencyReason}` : '')
    };

    onSubmit(requestData);
  };

  const resetForm = () => {
    setStep('patient');
    setSelectedPatient(null);
    setSelectedPrescription(null);
    setPatientSearch('');
    setFormData({
      quantity: '',
      priority: 'routine',
      notes: '',
      urgencyReason: ''
    });
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const renderPatientStep = () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium mb-2">Select Patient</h3>
        <p className="text-sm text-muted-foreground">Choose the patient for this medication request</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, MRN, or ward..."
          value={patientSearch}
          onChange={(e) => setPatientSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {filteredPatients.map((patient) => (
          <div
            key={patient.id}
            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedPatient?.id === patient.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:bg-muted/50'
            }`}
            onClick={() => setSelectedPatient(patient)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-sm text-muted-foreground">{patient.mrn}</p>
                  <p className="text-xs text-muted-foreground">
                    {patient.ward} - {patient.bed} • Age: {patient.age} • Weight: {patient.weight}kg
                  </p>
                </div>
              </div>
              {selectedPatient?.id === patient.id && (
                <CheckCircle className="h-5 w-5 text-primary" />
              )}
            </div>
          </div>
        ))}
      </div>

      {errors.patient && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{errors.patient}</AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderPrescriptionStep = () => {
    if (!selectedPatient) return null;

    const prescriptions = mockPrescriptions[selectedPatient.id] || [];

    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium mb-2">Select Prescription</h3>
          <p className="text-sm text-muted-foreground">
            Choose from active prescriptions for {selectedPatient.name}
          </p>
        </div>

        <div className="bg-muted/30 p-3 rounded-lg">
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{selectedPatient.name}</span>
            <Badge variant="outline">{selectedPatient.mrn}</Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {selectedPatient.ward} - {selectedPatient.bed}
          </p>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {prescriptions.map((prescription) => (
            <div
              key={prescription.id}
              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedPrescription?.id === prescription.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:bg-muted/50'
              }`}
              onClick={() => setSelectedPrescription(prescription)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Pill className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">{prescription.drugName}</p>
                    <p className="text-sm text-muted-foreground">
                      {prescription.dosage} {prescription.frequency} for {prescription.duration}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Prescribed by {prescription.prescribedBy} • {new Date(prescription.prescribedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                {selectedPrescription?.id === prescription.id && (
                  <CheckCircle className="h-5 w-5 text-primary" />
                )}
              </div>
            </div>
          ))}
        </div>

        {prescriptions.length === 0 && (
          <div className="text-center py-8">
            <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-muted-foreground">No active prescriptions found for this patient</p>
          </div>
        )}

        {errors.prescription && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{errors.prescription}</AlertDescription>
          </Alert>
        )}
      </div>
    );
  };

  const renderDetailsStep = () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium mb-2">Request Details</h3>
        <p className="text-sm text-muted-foreground">Specify quantity, priority, and additional notes</p>
      </div>

      <div className="bg-muted/30 p-3 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">{selectedPrescription?.drugName}</p>
            <p className="text-sm text-muted-foreground">
              {selectedPrescription?.dosage} {selectedPrescription?.frequency}
            </p>
          </div>
          <div className="text-right">
            <p className="font-medium">{selectedPatient?.name}</p>
            <p className="text-sm text-muted-foreground">{selectedPatient?.ward} - {selectedPatient?.bed}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity Required *</Label>
          <Input
            id="quantity"
            type="number"
            placeholder="Enter quantity"
            value={formData.quantity}
            onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
            className={errors.quantity ? 'border-red-500' : ''}
          />
          {errors.quantity && <p className="text-sm text-red-500">{errors.quantity}</p>}
        </div>

        <div className="space-y-2">
          <Label>Priority Level *</Label>
          <div className="flex space-x-2">
            {(['routine', 'urgent', 'stat'] as const).map((priority) => (
              <Button
                key={priority}
                variant={formData.priority === priority ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFormData(prev => ({ ...prev, priority }))}
                className="flex items-center space-x-1"
              >
                {getPriorityIcon(priority)}
                <span className="capitalize">{priority}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {(formData.priority === 'urgent' || formData.priority === 'stat') && (
        <div className="space-y-2">
          <Label htmlFor="urgencyReason">Reason for {formData.priority.toUpperCase()} Priority *</Label>
          <Textarea
            id="urgencyReason"
            placeholder="Explain why this request requires urgent/STAT attention..."
            value={formData.urgencyReason}
            onChange={(e) => setFormData(prev => ({ ...prev, urgencyReason: e.target.value }))}
            className={errors.urgencyReason ? 'border-red-500' : ''}
          />
          {errors.urgencyReason && <p className="text-sm text-red-500">{errors.urgencyReason}</p>}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea
          id="notes"
          placeholder="Any additional information for the pharmacist..."
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
        />
      </div>

      {formData.priority === 'stat' && (
        <Alert>
          <Zap className="h-4 w-4" />
          <AlertDescription>
            STAT orders will be immediately escalated to the pharmacy for urgent processing.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderReviewStep = () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium mb-2">Review Request</h3>
        <p className="text-sm text-muted-foreground">Confirm all details before submitting</p>
      </div>

      <div className="space-y-4">
        <div className="border rounded-lg p-4">
          <h4 className="font-medium mb-3">Patient Information</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Name:</span>
              <p>{selectedPatient?.name}</p>
            </div>
            <div>
              <span className="text-muted-foreground">MRN:</span>
              <p>{selectedPatient?.mrn}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Location:</span>
              <p>{selectedPatient?.ward} - {selectedPatient?.bed}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Weight:</span>
              <p>{selectedPatient?.weight}kg</p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h4 className="font-medium mb-3">Medication Details</h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-muted-foreground">Drug:</span>
              <p className="font-medium">{selectedPrescription?.drugName}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Dosage & Frequency:</span>
              <p>{selectedPrescription?.dosage} {selectedPrescription?.frequency}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Prescribed by:</span>
              <p>{selectedPrescription?.prescribedBy}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Quantity Requested:</span>
              <p className="font-medium">{formData.quantity} units</p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h4 className="font-medium mb-3">Request Details</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">Priority:</span>
              <Badge variant={getPriorityColor(formData.priority) as any} className="flex items-center space-x-1">
                {getPriorityIcon(formData.priority)}
                <span className="capitalize">{formData.priority}</span>
              </Badge>
            </div>
            {formData.urgencyReason && (
              <div>
                <span className="text-muted-foreground">Urgency Reason:</span>
                <p>{formData.urgencyReason}</p>
              </div>
            )}
            {formData.notes && (
              <div>
                <span className="text-muted-foreground">Additional Notes:</span>
                <p>{formData.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Alert>
        <Package className="h-4 w-4" />
        <AlertDescription>
          This request will be sent to the pharmacy and logged in the audit trail for compliance tracking.
        </AlertDescription>
      </Alert>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Medication Request</DialogTitle>
          <DialogDescription>
            Submit a structured request to the pharmacy for patient medication
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {(['patient', 'prescription', 'details', 'review'] as const).map((stepName, index) => (
            <div key={stepName} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === stepName 
                  ? 'bg-primary text-primary-foreground' 
                  : index < ['patient', 'prescription', 'details', 'review'].indexOf(step)
                    ? 'bg-primary/20 text-primary'
                    : 'bg-muted text-muted-foreground'
              }`}>
                {index + 1}
              </div>
              {index < 3 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  index < ['patient', 'prescription', 'details', 'review'].indexOf(step)
                    ? 'bg-primary'
                    : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[300px]">
          {step === 'patient' && renderPatientStep()}
          {step === 'prescription' && renderPrescriptionStep()}
          {step === 'details' && renderDetailsStep()}
          {step === 'review' && renderReviewStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={step === 'patient'}
          >
            Previous
          </Button>
          
          {step === 'review' ? (
            <Button 
              onClick={handleSubmit} 
              disabled={isLoading}
              className="min-w-32"
            >
              {isLoading ? 'Submitting...' : 'Submit Request'}
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Next
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}