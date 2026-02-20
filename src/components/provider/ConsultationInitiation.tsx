import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { 
  Stethoscope, 
  Heart, 
  Pill, 
  Hand,
  UserCheck,
  Search,
  User,
  Calendar,
  Video,
  Phone,
  MapPin,
  ArrowRight,
  X
} from "lucide-react";
import { toast } from "sonner@2.0.3";

type ProviderRole = 'doctor' | 'nurse' | 'pharmacist' | 'massage_acupuncture' | 'caregiver';
type ConsultationMode = 'telemedicine' | 'in_person';
type ConsultationType = 'routine' | 'followup' | 'referral';

interface Patient {
  id: string;
  name: string;
  patientId: string;
  age: number;
  gender: string;
  lastVisit?: string;
  conditions?: string[];
  insuranceStatus: 'active' | 'expired' | 'none';
}

interface ConsultationInitiationProps {
  open: boolean;
  onClose: () => void;
  onStartConsultation: (data: ConsultationData) => void;
}

interface ConsultationData {
  role: ProviderRole;
  patient: Patient;
  mode: ConsultationMode;
  type: ConsultationType;
  notes?: string;
}

const providerRoles = [
  {
    id: 'doctor' as ProviderRole,
    name: 'Doctor',
    description: 'Medical diagnosis, treatment planning, prescriptions',
    icon: Stethoscope,
    color: 'bg-primary/10 text-primary',
    capabilities: ['Diagnose conditions', 'Prescribe medications', 'Order tests', 'Create treatment plans']
  },
  {
    id: 'nurse' as ProviderRole,
    name: 'Nurse',
    description: 'Patient monitoring, medication administration, care coordination',
    icon: Heart,
    color: 'bg-green-100 text-green-800',
    capabilities: ['Monitor vitals', 'Administer medications', 'Wound care', 'Patient education']
  },
  {
    id: 'pharmacist' as ProviderRole,
    name: 'Pharmacist',
    description: 'Medication review, drug interactions, pharmacy consultation',
    icon: Pill,
    color: 'bg-blue-100 text-blue-800',
    capabilities: ['Medication review', 'Drug interaction checks', 'Dosage optimization', 'Patient counseling']
  },
  {
    id: 'massage_acupuncture' as ProviderRole,
    name: 'Medical Massage / Acupuncture',
    description: 'Physical therapy, pain management, rehabilitation',
    icon: Hand,
    color: 'bg-purple-100 text-purple-800',
    capabilities: ['Pain management', 'Physical therapy', 'Acupuncture treatments', 'Mobility assessment']
  },
  {
    id: 'caregiver' as ProviderRole,
    name: 'Caregiver',
    description: 'Daily care monitoring, assistance, health observation',
    icon: UserCheck,
    color: 'bg-orange-100 text-orange-800',
    capabilities: ['Daily observations', 'Mobility assistance', 'Medication reminders', 'Health monitoring']
  }
];

// Mock patient data
const mockPatients: Patient[] = [
  {
    id: 'PAT001',
    name: 'Adebayo Ogundimu',
    patientId: 'PAT001',
    age: 45,
    gender: 'Male',
    lastVisit: '2 weeks ago',
    conditions: ['Hypertension', 'Type 2 Diabetes'],
    insuranceStatus: 'active'
  },
  {
    id: 'PAT002',
    name: 'Kemi Adebisi',
    patientId: 'PAT002',
    age: 38,
    gender: 'Female',
    lastVisit: '1 month ago',
    conditions: ['Asthma'],
    insuranceStatus: 'active'
  },
  {
    id: 'PAT003',
    name: 'Emeka Nwosu',
    patientId: 'PAT003',
    age: 52,
    gender: 'Male',
    lastVisit: '3 months ago',
    conditions: ['Arthritis', 'High Cholesterol'],
    insuranceStatus: 'expired'
  },
  {
    id: 'PAT004',
    name: 'Fatima Ibrahim',
    patientId: 'PAT004',
    age: 29,
    gender: 'Female',
    lastVisit: 'New patient',
    conditions: [],
    insuranceStatus: 'active'
  },
  {
    id: 'PAT005',
    name: 'Chioma Okeke',
    patientId: 'PAT005',
    age: 41,
    gender: 'Female',
    lastVisit: '1 week ago',
    conditions: ['Migraine'],
    insuranceStatus: 'active'
  }
];

export function ConsultationInitiation({ open, onClose, onStartConsultation }: ConsultationInitiationProps) {
  const [currentStep, setCurrentStep] = useState<'role' | 'patient' | 'details'>('role');
  const [selectedRole, setSelectedRole] = useState<ProviderRole | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [consultationMode, setConsultationMode] = useState<ConsultationMode>('telemedicine');
  const [consultationType, setConsultationType] = useState<ConsultationType>('routine');
  const [searchTerm, setSearchTerm] = useState('');
  const [notes, setNotes] = useState('');

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRoleSelect = (role: ProviderRole) => {
    setSelectedRole(role);
    setCurrentStep('patient');
  };

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setCurrentStep('details');
  };

  const handleStartConsultation = () => {
    if (!selectedRole || !selectedPatient) return;

    const consultationData: ConsultationData = {
      role: selectedRole,
      patient: selectedPatient,
      mode: consultationMode,
      type: consultationType,
      notes: notes || undefined
    };

    onStartConsultation(consultationData);
    toast.success(`${providerRoles.find(r => r.id === selectedRole)?.name} consultation started with ${selectedPatient.name}`);
    handleClose();
  };

  const handleClose = () => {
    setCurrentStep('role');
    setSelectedRole(null);
    setSelectedPatient(null);
    setConsultationMode('telemedicine');
    setConsultationType('routine');
    setSearchTerm('');
    setNotes('');
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'role':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Select Your Provider Role</h3>
              <p className="text-muted-foreground">Choose the role you'll be acting in for this consultation</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {providerRoles.map((role) => {
                const Icon = role.icon;
                return (
                  <Card
                    key={role.id}
                    className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/50"
                    onClick={() => handleRoleSelect(role.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`rounded-full p-2 ${role.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{role.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{role.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Key capabilities:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {role.capabilities.slice(0, 2).map((capability, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {capability}
                            </Badge>
                          ))}
                          {role.capabilities.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{role.capabilities.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'patient':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Select Patient</h3>
                <p className="text-muted-foreground">Choose the patient for this consultation</p>
              </div>
              <Button variant="outline" onClick={() => setCurrentStep('role')}>
                Change Role
              </Button>
            </div>

            {/* Role Badge */}
            <div className="flex items-center space-x-2">
              <Badge className="bg-primary/10 text-primary">
                Acting as: {providerRoles.find(r => r.id === selectedRole)?.name}
              </Badge>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Patient Cards */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredPatients.map((patient) => (
                <Card
                  key={patient.id}
                  className="cursor-pointer hover:shadow-md transition-shadow border hover:border-primary/50"
                  onClick={() => handlePatientSelect(patient)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-primary/10 rounded-full p-2">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{patient.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {patient.patientId} • {patient.age}y {patient.gender}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Last visit: {patient.lastVisit}
                          </p>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <Badge 
                          variant={patient.insuranceStatus === 'active' ? 'default' : 
                                  patient.insuranceStatus === 'expired' ? 'destructive' : 'outline'}
                        >
                          {patient.insuranceStatus}
                        </Badge>
                        {patient.conditions && patient.conditions.length > 0 && (
                          <div className="flex flex-wrap gap-1 justify-end">
                            {patient.conditions.slice(0, 2).map((condition, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {condition}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'details':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Consultation Details</h3>
                <p className="text-muted-foreground">Configure the consultation settings</p>
              </div>
              <Button variant="outline" onClick={() => setCurrentStep('patient')}>
                Change Patient
              </Button>
            </div>

            {/* Selection Summary */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary rounded-full p-2">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{selectedPatient?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedPatient?.patientId} • Acting as {providerRoles.find(r => r.id === selectedRole)?.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Consultation Mode */}
              <div className="space-y-3">
                <Label>Consultation Mode</Label>
                <div className="grid grid-cols-1 gap-2">
                  <div 
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      consultationMode === 'telemedicine' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setConsultationMode('telemedicine')}
                  >
                    <div className="flex items-center space-x-2">
                      <Video className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="font-medium">Telemedicine</p>
                        <p className="text-xs text-muted-foreground">Video/audio consultation</p>
                      </div>
                    </div>
                  </div>
                  <div 
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      consultationMode === 'in_person' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setConsultationMode('in_person')}
                  >
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="font-medium">In-Person</p>
                        <p className="text-xs text-muted-foreground">Physical clinic visit</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation Type */}
              <div className="space-y-3">
                <Label>Consultation Type</Label>
                <Select value={consultationType} onValueChange={(value: ConsultationType) => setConsultationType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="routine">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>Routine</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="followup">
                      <div className="flex items-center space-x-2">
                        <ArrowRight className="h-4 w-4" />
                        <span>Follow-up</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="referral">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Referral</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-3">
              <Label htmlFor="consultation-notes">Additional Notes (Optional)</Label>
              <Textarea
                id="consultation-notes"
                placeholder="Enter any additional notes or context for this consultation..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[100px]"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleStartConsultation} className="bg-primary hover:bg-primary/90">
                <Stethoscope className="h-4 w-4 mr-2" />
                Start Consultation
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-primary" />
            New Consultation
          </DialogTitle>
          <DialogDescription>
            {currentStep === 'role' && 'Select your provider role for this consultation'}
            {currentStep === 'patient' && 'Choose the patient you want to consult with'}
            {currentStep === 'details' && 'Configure consultation mode and type'}
          </DialogDescription>
        </DialogHeader>

        {renderStepContent()}
      </DialogContent>
    </Dialog>
  );
}