import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Checkbox } from "../../ui/checkbox";
import { Separator } from "../../ui/separator";
import { ScrollArea } from "../../ui/scroll-area";
import {
  User,
  MapPin,
  Calendar as CalendarIcon,
  Clock,
  Bed,
  Users,
  Activity,
  AlertCircle,
  CheckCircle,
  FileText,
  Stethoscope,
  Heart,
  Building,
  DollarSign,
  TrendingUp,
  BarChart3,
  Download,
  Print,
  Eye,
  Edit,
  Trash2,
  Plus,
  Minus,
  X,
  Search,
  Filter,
  Settings,
  UserPlus,
  Phone,
  Mail,
  Calendar as CalendarDays,
  CreditCard,
  Shield,
  Home,
  Briefcase
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner@2.0.3";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

// Interface definitions
interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  condition?: string;
  admissionReason?: string;
  medicalHistory?: string[];
  allergies?: string[];
  currentMedications?: string[];
  wardId?: string;
  bedNumber?: string;
  admissionDate?: Date;
  expectedDischarge?: Date;
  attendingPhysician?: string;
  status: 'pending' | 'admitted' | 'stable' | 'critical' | 'discharge-ready' | 'discharged';
}

interface Ward {
  id: string;
  name: string;
  capacity: number;
  occupied: number;
  available: number;
  wardType: 'icu' | 'general' | 'surgical' | 'pediatric' | 'maternity' | 'emergency';
  staffAssigned: string[];
  equipment: string[];
}

interface Procedure {
  id: string;
  name: string;
  patient: string;
  patientId: string;
  surgeon: string;
  assistants: string[];
  scheduledDate: Date;
  estimatedDuration: number;
  theater: string;
  priority: 'routine' | 'urgent' | 'emergency';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  requirements: string[];
  notes?: string;
  preOpInstructions?: string;
  postOpInstructions?: string;
}

interface EMRAdminModalsProps {
  // New Admission Modal
  showNewAdmissionModal: boolean;
  onNewAdmissionClose: () => void;
  onAdmissionCreated: (admission: Patient) => void;

  // Action Popup for Admissions
  showAdmissionActionModal: boolean;
  onAdmissionActionClose: () => void;
  selectedPatient: Patient | null;
  onPatientUpdated: (patient: Patient) => void;
  onAdmitToWard?: () => void;
  onAssignBed?: () => void;
  onAssignPhysician?: () => void;
  onViewChart?: () => void;

  // Discharge Planning Modal
  showDischargePlanningModal: boolean;
  onDischargePlanningClose: () => void;
  onDischargeScheduled: (patientId: string, dischargeData: any) => void;

  // Bed Management Modal
  showBedManagementModal: boolean;
  onBedManagementClose: () => void;
  onBedAssigned: (wardId: string, bedNumber: string, patientId: string) => void;

  // Patient Flow Report Modal
  showPatientFlowReportModal: boolean;
  onPatientFlowReportClose: () => void;

  // Ward Action Modal
  showWardActionModal: boolean;
  onWardActionClose: () => void;
  selectedWard: Ward | null;
  onWardUpdated: (ward: Ward) => void;

  // Schedule Procedure Modal
  showScheduleProcedureModal: boolean;
  onScheduleProcedureClose: () => void;
  onProcedureScheduled: (procedure: Procedure) => void;

  // Procedure Action Modal
  showProcedureActionModal: boolean;
  onProcedureActionClose: () => void;
  selectedProcedure: Procedure | null;
  onProcedureUpdated: (procedure: Procedure) => void;

  // Report Modals
  showOccupancyReportModal: boolean;
  onOccupancyReportClose: () => void;

  showFinancialReportModal: boolean;
  onFinancialReportClose: () => void;

  showQualityReportModal: boolean;
  onQualityReportClose: () => void;

  showPatientFlowAnalysisModal: boolean;
  onPatientFlowAnalysisClose: () => void;

  showClinicalPerformanceModal: boolean;
  onClinicalPerformanceClose: () => void;

  showOperationsReportModal: boolean;
  onOperationsReportClose: () => void;
}

// Mock data for reports
const occupancyData = [
  { ward: 'ICU', capacity: 12, occupied: 10, rate: 83 },
  { ward: 'General Med A', capacity: 24, occupied: 18, rate: 75 },
  { ward: 'General Med B', capacity: 24, occupied: 22, rate: 92 },
  { ward: 'Surgical A', capacity: 20, occupied: 15, rate: 75 },
  { ward: 'Surgical B', capacity: 20, occupied: 17, rate: 85 },
  { ward: 'Pediatrics', capacity: 16, occupied: 12, rate: 75 }
];

const financialData = [
  { month: 'Jun', revenue: 6.8, costs: 4.2, profit: 2.6 },
  { month: 'Jul', revenue: 7.2, costs: 4.5, profit: 2.7 },
  { month: 'Aug', revenue: 7.8, costs: 4.8, profit: 3.0 }
];

const qualityMetrics = [
  { metric: 'Patient Satisfaction', value: 87, target: 85, status: 'above' },
  { metric: 'Readmission Rate', value: 3.1, target: 5.0, status: 'above' },
  { metric: 'Infection Rate', value: 1.2, target: 2.0, status: 'above' },
  { metric: 'Mortality Rate', value: 0.8, target: 1.5, status: 'above' }
];

const patientFlowData = [
  { hour: '6:00', admissions: 2, discharges: 0, transfers: 1 },
  { hour: '8:00', admissions: 5, discharges: 2, transfers: 3 },
  { hour: '10:00', admissions: 8, discharges: 4, transfers: 2 },
  { hour: '12:00', admissions: 6, discharges: 8, transfers: 4 },
  { hour: '14:00', admissions: 4, discharges: 12, transfers: 3 },
  { hour: '16:00', admissions: 3, discharges: 8, transfers: 2 },
  { hour: '18:00', admissions: 2, discharges: 3, transfers: 1 },
  { hour: '20:00', admissions: 1, discharges: 1, transfers: 1 }
];

const clinicalData = [
  { provider: 'Dr. Adebayo', patients: 24, procedures: 8, satisfaction: 92 },
  { provider: 'Dr. Santos', patients: 18, procedures: 6, satisfaction: 89 },
  { provider: 'Dr. Ibrahim', patients: 16, procedures: 4, satisfaction: 94 },
  { provider: 'Dr. Okonkwo', patients: 22, procedures: 10, satisfaction: 88 }
];

const nigerianStates = [
  'Lagos', 'Kano', 'Rivers', 'Kaduna', 'Oyo', 'Imo', 'Benue', 'Anambra', 'Delta', 'Ondo',
  'Osun', 'Ogun', 'Kogi', 'Zamfara', 'Enugu', 'Kebbi', 'Edo', 'Plateau', 'Adamawa', 'Cross River'
];

const nigerianInsurers = [
  'NHIS', 'AIICO Insurance', 'Leadway Health', 'Hygeia HMO', 'Total Health Trust',
  'Mutual Benefits Assurance', 'Integrated Healthcare', 'Reliance HMO'
];

const hospitalWards = [
  { id: 'icu', name: 'Intensive Care Unit', beds: ['ICU-01', 'ICU-02', 'ICU-03', 'ICU-04', 'ICU-05', 'ICU-06', 'ICU-07', 'ICU-08', 'ICU-09', 'ICU-10', 'ICU-11', 'ICU-12'] },
  { id: 'general-a', name: 'General Medicine A', beds: Array.from({length: 24}, (_, i) => `GA-${String(i + 1).padStart(2, '0')}`) },
  { id: 'general-b', name: 'General Medicine B', beds: Array.from({length: 24}, (_, i) => `GB-${String(i + 1).padStart(2, '0')}`) },
  { id: 'surgical-a', name: 'Surgical Ward A', beds: Array.from({length: 20}, (_, i) => `SA-${String(i + 1).padStart(2, '0')}`) },
  { id: 'surgical-b', name: 'Surgical Ward B', beds: Array.from({length: 20}, (_, i) => `SB-${String(i + 1).padStart(2, '0')}`) },
  { id: 'pediatrics', name: 'Pediatrics Ward', beds: Array.from({length: 16}, (_, i) => `PED-${String(i + 1).padStart(2, '0')}`) }
];

export function EMRAdminModals(props: EMRAdminModalsProps) {
  const [newAdmissionForm, setNewAdmissionForm] = useState<Partial<Patient>>({
    name: '',
    age: 0,
    gender: '',
    phone: '',
    email: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    admissionReason: '',
    status: 'pending'
  });

  const [procedureForm, setProcedureForm] = useState<Partial<Procedure>>({
    name: '',
    patient: '',
    surgeon: '',
    scheduledDate: new Date(),
    estimatedDuration: 60,
    theater: '',
    priority: 'routine',
    status: 'scheduled',
    requirements: [],
    assistants: []
  });

  const [dischargeForm, setDischargeForm] = useState({
    dischargeDate: new Date(),
    dischargeReason: '',
    followUpRequired: false,
    followUpDate: new Date(),
    medications: '',
    instructions: '',
    transportArranged: false
  });

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [reportDateRange, setReportDateRange] = useState({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    to: new Date()
  });

  const handleNewAdmissionSubmit = () => {
    if (!newAdmissionForm.name || !newAdmissionForm.phone || !newAdmissionForm.admissionReason) {
      toast.error("Please fill in all required fields");
      return;
    }

    const admission: Patient = {
      id: `ADM-${Date.now()}`,
      name: newAdmissionForm.name!,
      age: newAdmissionForm.age!,
      gender: newAdmissionForm.gender!,
      phone: newAdmissionForm.phone!,
      email: newAdmissionForm.email || '',
      address: newAdmissionForm.address!,
      emergencyContact: newAdmissionForm.emergencyContact!,
      emergencyPhone: newAdmissionForm.emergencyPhone!,
      condition: newAdmissionForm.admissionReason,
      admissionReason: newAdmissionForm.admissionReason,
      admissionDate: new Date(),
      status: 'pending',
      medicalHistory: [],
      allergies: [],
      currentMedications: []
    };

    props.onAdmissionCreated(admission);
    toast.success(`${admission.name} has been registered for admission`);
    setNewAdmissionForm({
      name: '',
      age: 0,
      gender: '',
      phone: '',
      email: '',
      address: '',
      emergencyContact: '',
      emergencyPhone: '',
      admissionReason: '',
      status: 'pending'
    });
    props.onNewAdmissionClose();
  };

  const handleProcedureSubmit = () => {
    if (!procedureForm.name || !procedureForm.patient || !procedureForm.surgeon) {
      toast.error("Please fill in all required fields");
      return;
    }

    const procedure: Procedure = {
      id: `PROC-${Date.now()}`,
      name: procedureForm.name!,
      patient: procedureForm.patient!,
      patientId: `PAT-${Date.now()}`,
      surgeon: procedureForm.surgeon!,
      assistants: procedureForm.assistants || [],
      scheduledDate: procedureForm.scheduledDate!,
      estimatedDuration: procedureForm.estimatedDuration!,
      theater: procedureForm.theater!,
      priority: procedureForm.priority!,
      status: 'scheduled',
      requirements: procedureForm.requirements || []
    };

    props.onProcedureScheduled(procedure);
    toast.success(`${procedure.name} has been scheduled for ${procedure.patient}`);
    setProcedureForm({
      name: '',
      patient: '',
      surgeon: '',
      scheduledDate: new Date(),
      estimatedDuration: 60,
      theater: '',
      priority: 'routine',
      status: 'scheduled',
      requirements: [],
      assistants: []
    });
    props.onScheduleProcedureClose();
  };

  const handleDischargeSubmit = () => {
    if (!props.selectedPatient) return;

    const dischargeData = {
      patientId: props.selectedPatient.id,
      dischargeDate: dischargeForm.dischargeDate,
      dischargeReason: dischargeForm.dischargeReason,
      followUpRequired: dischargeForm.followUpRequired,
      followUpDate: dischargeForm.followUpDate,
      medications: dischargeForm.medications,
      instructions: dischargeForm.instructions,
      transportArranged: dischargeForm.transportArranged
    };

    props.onDischargeScheduled(props.selectedPatient.id, dischargeData);
    toast.success(`Discharge scheduled for ${props.selectedPatient.name}`);
    props.onDischargePlanningClose();
  };

  return (
    <>
      {/* New Admission Modal */}
      <Dialog open={props.showNewAdmissionModal} onOpenChange={props.onNewAdmissionClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              New Patient Admission
            </DialogTitle>
            <DialogDescription>
              Register a new patient for hospital admission with comprehensive medical information
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="medical">Medical</TabsTrigger>
                  <TabsTrigger value="emergency">Emergency</TabsTrigger>
                  <TabsTrigger value="insurance">Insurance</TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={newAdmissionForm.name}
                        onChange={(e) => setNewAdmissionForm({...newAdmissionForm, name: e.target.value})}
                        placeholder="Enter patient's full name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        value={newAdmissionForm.age}
                        onChange={(e) => setNewAdmissionForm({...newAdmissionForm, age: parseInt(e.target.value)})}
                        placeholder="Enter age"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gender">Gender *</Label>
                      <Select value={newAdmissionForm.gender} onValueChange={(value) => setNewAdmissionForm({...newAdmissionForm, gender: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={newAdmissionForm.phone}
                        onChange={(e) => setNewAdmissionForm({...newAdmissionForm, phone: e.target.value})}
                        placeholder="+234 801 234 5678"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newAdmissionForm.email}
                      onChange={(e) => setNewAdmissionForm({...newAdmissionForm, email: e.target.value})}
                      placeholder="patient@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address">Home Address *</Label>
                    <Textarea
                      id="address"
                      value={newAdmissionForm.address}
                      onChange={(e) => setNewAdmissionForm({...newAdmissionForm, address: e.target.value})}
                      placeholder="Enter complete address including street, city, and state"
                      rows={3}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="medical" className="space-y-4">
                  <div>
                    <Label htmlFor="admissionReason">Reason for Admission *</Label>
                    <Textarea
                      id="admissionReason"
                      value={newAdmissionForm.admissionReason}
                      onChange={(e) => setNewAdmissionForm({...newAdmissionForm, admissionReason: e.target.value})}
                      placeholder="Describe the primary reason for admission"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Medical History</Label>
                    <div className="space-y-2">
                      {['Hypertension', 'Diabetes', 'Heart Disease', 'Asthma', 'Previous Surgery'].map((condition) => (
                        <div key={condition} className="flex items-center space-x-2">
                          <Checkbox
                            id={condition}
                            checked={newAdmissionForm.medicalHistory?.includes(condition)}
                            onCheckedChange={(checked) => {
                              const history = newAdmissionForm.medicalHistory || [];
                              if (checked) {
                                setNewAdmissionForm({
                                  ...newAdmissionForm,
                                  medicalHistory: [...history, condition]
                                });
                              } else {
                                setNewAdmissionForm({
                                  ...newAdmissionForm,
                                  medicalHistory: history.filter(h => h !== condition)
                                });
                              }
                            }}
                          />
                          <Label htmlFor={condition}>{condition}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Known Allergies</Label>
                    <div className="space-y-2">
                      {['Penicillin', 'Latex', 'Food Allergies', 'Environmental Allergies', 'No Known Allergies'].map((allergy) => (
                        <div key={allergy} className="flex items-center space-x-2">
                          <Checkbox
                            id={allergy}
                            checked={newAdmissionForm.allergies?.includes(allergy)}
                            onCheckedChange={(checked) => {
                              const allergies = newAdmissionForm.allergies || [];
                              if (checked) {
                                setNewAdmissionForm({
                                  ...newAdmissionForm,
                                  allergies: [...allergies, allergy]
                                });
                              } else {
                                setNewAdmissionForm({
                                  ...newAdmissionForm,
                                  allergies: allergies.filter(a => a !== allergy)
                                });
                              }
                            }}
                          />
                          <Label htmlFor={allergy}>{allergy}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="emergency" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
                      <Input
                        id="emergencyContact"
                        value={newAdmissionForm.emergencyContact}
                        onChange={(e) => setNewAdmissionForm({...newAdmissionForm, emergencyContact: e.target.value})}
                        placeholder="Enter emergency contact name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="emergencyPhone">Emergency Contact Phone *</Label>
                      <Input
                        id="emergencyPhone"
                        value={newAdmissionForm.emergencyPhone}
                        onChange={(e) => setNewAdmissionForm({...newAdmissionForm, emergencyPhone: e.target.value})}
                        placeholder="+234 801 234 5678"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="insurance" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                      <Select value={newAdmissionForm.insuranceProvider} onValueChange={(value) => setNewAdmissionForm({...newAdmissionForm, insuranceProvider: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select insurance provider" />
                        </SelectTrigger>
                        <SelectContent>
                          {nigerianInsurers.map((insurer) => (
                            <SelectItem key={insurer} value={insurer}>{insurer}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="insuranceNumber">Insurance Number</Label>
                      <Input
                        id="insuranceNumber"
                        value={newAdmissionForm.insuranceNumber}
                        onChange={(e) => setNewAdmissionForm({...newAdmissionForm, insuranceNumber: e.target.value})}
                        placeholder="Enter insurance policy number"
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={props.onNewAdmissionClose}>
                  Cancel
                </Button>
                <Button onClick={handleNewAdmissionSubmit}>
                  Register for Admission
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Admission Action Modal */}
      <Dialog open={props.showAdmissionActionModal} onOpenChange={props.onAdmissionActionClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Patient Actions - {props.selectedPatient?.name}
            </DialogTitle>
            <DialogDescription>
              Manage patient status, bed assignment, and care coordination
            </DialogDescription>
          </DialogHeader>
          
          {props.selectedPatient && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{props.selectedPatient.name}</CardTitle>
                      <CardDescription>
                        {props.selectedPatient.age} years old • {props.selectedPatient.gender} • {props.selectedPatient.wardId || 'Unassigned ward'}
                      </CardDescription>
                    </div>
                    <Badge variant={
                      props.selectedPatient.status === 'critical' ? 'destructive' :
                      props.selectedPatient.status === 'stable' ? 'default' :
                      props.selectedPatient.status === 'discharge-ready' ? 'secondary' :
                      'outline'
                    }>
                      {props.selectedPatient.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Phone</p>
                      <p>{props.selectedPatient.phone}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Emergency Contact</p>
                      <p>{props.selectedPatient.emergencyContact}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Admission Reason</p>
                      <p>{props.selectedPatient.admissionReason}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Attending Physician</p>
                      <p>{props.selectedPatient.attendingPhysician || 'Not assigned'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Button 
                  className="h-12"
                  onClick={() => {
                    props.onAdmissionActionClose();
                    props.onAdmitToWard?.();
                  }}
                >
                  <Bed className="mr-2 h-4 w-4" />
                  Admit to Ward
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    props.onAdmissionActionClose();
                    props.onAssignBed?.();
                  }}
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  Assign Bed
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    props.onAdmissionActionClose();
                    props.onAssignPhysician?.();
                  }}
                >
                  <Stethoscope className="mr-2 h-4 w-4" />
                  Assign Physician
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    props.onAdmissionActionClose();
                    props.onViewChart?.();
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  View Chart
                </Button>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={props.onAdmissionActionClose}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Discharge Planning Modal */}
      <Dialog open={props.showDischargePlanningModal} onOpenChange={props.onDischargePlanningClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5" />
              Discharge Planning - {props.selectedPatient?.name}
            </DialogTitle>
            <DialogDescription>
              Plan and coordinate patient discharge with follow-up care
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Discharge Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {format(dischargeForm.dischargeDate, "PPP")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dischargeForm.dischargeDate}
                      onSelect={(date) => date && setDischargeForm({...dischargeForm, dischargeDate: date})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label htmlFor="dischargeReason">Discharge Reason</Label>
                <Select value={dischargeForm.dischargeReason} onValueChange={(value) => setDischargeForm({...dischargeForm, dischargeReason: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recovered">Patient Recovered</SelectItem>
                    <SelectItem value="stable">Stable - Home Care</SelectItem>
                    <SelectItem value="transfer">Transfer to Another Facility</SelectItem>
                    <SelectItem value="against-advice">Against Medical Advice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="medications">Discharge Medications</Label>
              <Textarea
                id="medications"
                value={dischargeForm.medications}
                onChange={(e) => setDischargeForm({...dischargeForm, medications: e.target.value})}
                placeholder="List medications to be continued at home"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="instructions">Home Care Instructions</Label>
              <Textarea
                id="instructions"
                value={dischargeForm.instructions}
                onChange={(e) => setDischargeForm({...dischargeForm, instructions: e.target.value})}
                placeholder="Provide detailed instructions for home care"
                rows={4}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="followUp"
                  checked={dischargeForm.followUpRequired}
                  onCheckedChange={(checked) => setDischargeForm({...dischargeForm, followUpRequired: checked as boolean})}
                />
                <Label htmlFor="followUp">Follow-up appointment required</Label>
              </div>

              {dischargeForm.followUpRequired && (
                <div>
                  <Label>Follow-up Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(dischargeForm.followUpDate, "PPP")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dischargeForm.followUpDate}
                        onSelect={(date) => date && setDischargeForm({...dischargeForm, followUpDate: date})}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="transport"
                  checked={dischargeForm.transportArranged}
                  onCheckedChange={(checked) => setDischargeForm({...dischargeForm, transportArranged: checked as boolean})}
                />
                <Label htmlFor="transport">Transportation arranged</Label>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={props.onDischargePlanningClose}>
                Cancel
              </Button>
              <Button onClick={handleDischargeSubmit}>
                Schedule Discharge
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bed Management Modal */}
      <Dialog open={props.showBedManagementModal} onOpenChange={props.onBedManagementClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bed className="h-5 w-5" />
              Bed Management & Assignment
            </DialogTitle>
            <DialogDescription>
              Real-time bed availability and patient assignment across all wards
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              {hospitalWards.map((ward) => (
                <Card key={ward.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{ward.name}</CardTitle>
                      <Badge variant="outline">
                        {ward.beds.length} beds total
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-6 gap-2">
                      {ward.beds.map((bed) => {
                        const isOccupied = Math.random() > 0.3; // Mock occupancy
                        return (
                          <Button
                            key={bed}
                            variant={isOccupied ? "destructive" : "outline"}
                            size="sm"
                            className="h-12 text-xs"
                            onClick={() => {
                              if (!isOccupied) {
                                toast.success(`Bed ${bed} selected for assignment`);
                                props.onBedAssigned(ward.id, bed, 'patient-id');
                              } else {
                                toast.info(`Bed ${bed} is currently occupied`);
                              }
                            }}
                          >
                            <div className="text-center">
                              <div>{bed}</div>
                              <div className="text-xs opacity-75">
                                {isOccupied ? 'Occupied' : 'Available'}
                              </div>
                            </div>
                          </Button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={props.onBedManagementClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Patient Flow Report Modal */}
      <Dialog open={props.showPatientFlowReportModal} onOpenChange={props.onPatientFlowReportClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Patient Flow Report
            </DialogTitle>
            <DialogDescription>
              Comprehensive analysis of patient movement and hospital flow metrics
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-4 gap-4">
                <Card className="bg-sky-50 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-sky-900 dark:text-sky-100">94</div>
                      <div className="text-sm text-sky-600 dark:text-sky-400">Current Census</div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-fuchsia-50 dark:bg-fuchsia-950/30 border-fuchsia-100 dark:border-fuchsia-900">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-fuchsia-900 dark:text-fuchsia-100">12</div>
                      <div className="text-sm text-fuchsia-600 dark:text-fuchsia-400">Today's Admits</div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-lime-50 dark:bg-lime-950/30 border-lime-100 dark:border-lime-900">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-lime-900 dark:text-lime-100">8</div>
                      <div className="text-sm text-lime-600 dark:text-lime-400">Today's Discharges</div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-orange-50 dark:bg-orange-950/30 border-orange-100 dark:border-orange-900">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">4.2</div>
                      <div className="text-sm text-orange-600 dark:text-orange-400">Avg Length of Stay</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Flow Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Patient Flow by Hour</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={patientFlowData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="admissions" stroke="#1F4880" name="Admissions" />
                      <Line type="monotone" dataKey="discharges" stroke="#8FAF04" name="Discharges" />
                      <Line type="monotone" dataKey="transfers" stroke="#dc2626" name="Transfers" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button variant="outline" onClick={props.onPatientFlowReportClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Ward Action Modal */}
      <Dialog open={props.showWardActionModal} onOpenChange={props.onWardActionClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Ward Management - {props.selectedWard?.name}
            </DialogTitle>
            <DialogDescription>
              Manage ward operations, staff assignments, and resources
            </DialogDescription>
          </DialogHeader>
          
          {props.selectedWard && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{props.selectedWard.name}</CardTitle>
                    <Badge variant={props.selectedWard.available <= 2 ? 'destructive' : 'default'}>
                      {Math.round((props.selectedWard.occupied / props.selectedWard.capacity) * 100)}% occupied
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold">{props.selectedWard.capacity}</div>
                      <div className="text-sm text-muted-foreground">Total Beds</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{props.selectedWard.occupied}</div>
                      <div className="text-sm text-muted-foreground">Occupied</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{props.selectedWard.available}</div>
                      <div className="text-sm text-muted-foreground">Available</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Button 
                  className="h-12"
                  onClick={() => {
                    toast.success("Opening staff assignment interface...");
                    props.onWardActionClose();
                  }}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Manage Staff
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    toast.success("Opening bed management...");
                    props.onWardActionClose();
                  }}
                >
                  <Bed className="mr-2 h-4 w-4" />
                  Bed Status
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    toast.success("Opening patient list...");
                    props.onWardActionClose();
                  }}
                >
                  <Activity className="mr-2 h-4 w-4" />
                  Patient List
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    toast.success("Opening equipment management...");
                    props.onWardActionClose();
                  }}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Equipment
                </Button>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={props.onWardActionClose}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Schedule Procedure Modal */}
      <Dialog open={props.showScheduleProcedureModal} onOpenChange={props.onScheduleProcedureClose}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5" />
              Schedule New Procedure
            </DialogTitle>
            <DialogDescription>
              Schedule surgical procedures and coordinate operating theater resources
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="procedureName">Procedure Name *</Label>
                  <Select value={procedureForm.name} onValueChange={(value) => setProcedureForm({...procedureForm, name: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select procedure" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="appendectomy">Appendectomy</SelectItem>
                      <SelectItem value="cholecystectomy">Cholecystectomy</SelectItem>
                      <SelectItem value="hernia-repair">Hernia Repair</SelectItem>
                      <SelectItem value="cataract-surgery">Cataract Surgery</SelectItem>
                      <SelectItem value="cardiac-catheterization">Cardiac Catheterization</SelectItem>
                      <SelectItem value="arthroscopy">Arthroscopy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="patientName">Patient Name *</Label>
                  <Input
                    id="patientName"
                    value={procedureForm.patient}
                    onChange={(e) => setProcedureForm({...procedureForm, patient: e.target.value})}
                    placeholder="Enter patient name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="surgeon">Lead Surgeon *</Label>
                  <Select value={procedureForm.surgeon} onValueChange={(value) => setProcedureForm({...procedureForm, surgeon: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select surgeon" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dr. Adebayo Okafor">Dr. Adebayo Okafor</SelectItem>
                      <SelectItem value="Dr. Bisi Adebayo">Dr. Bisi Adebayo</SelectItem>
                      <SelectItem value="Dr. Emeka Okonkwo">Dr. Emeka Okonkwo</SelectItem>
                      <SelectItem value="Dr. Sarah Ibrahim">Dr. Sarah Ibrahim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="theater">Operating Theater *</Label>
                  <Select value={procedureForm.theater} onValueChange={(value) => setProcedureForm({...procedureForm, theater: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select theater" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="OR-1">Operating Room 1</SelectItem>
                      <SelectItem value="OR-2">Operating Room 2</SelectItem>
                      <SelectItem value="OR-3">Operating Room 3</SelectItem>
                      <SelectItem value="Cath Lab">Cardiac Catheterization Lab</SelectItem>
                      <SelectItem value="Endo Suite">Endoscopy Suite</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Scheduled Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(procedureForm.scheduledDate || new Date(), "PPP")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={procedureForm.scheduledDate}
                        onSelect={(date) => date && setProcedureForm({...procedureForm, scheduledDate: date})}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={procedureForm.estimatedDuration}
                    onChange={(e) => setProcedureForm({...procedureForm, estimatedDuration: parseInt(e.target.value)})}
                    placeholder="120"
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority *</Label>
                  <Select value={procedureForm.priority} onValueChange={(value) => setProcedureForm({...procedureForm, priority: value as 'routine' | 'urgent' | 'emergency'})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Procedure Requirements</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {['Anesthesiologist', 'Surgical Nurse', 'Scrub Technician', 'Blood Bank', 'Special Equipment', 'Post-Op ICU'].map((requirement) => (
                    <div key={requirement} className="flex items-center space-x-2">
                      <Checkbox
                        id={requirement}
                        checked={procedureForm.requirements?.includes(requirement)}
                        onCheckedChange={(checked) => {
                          const requirements = procedureForm.requirements || [];
                          if (checked) {
                            setProcedureForm({
                              ...procedureForm,
                              requirements: [...requirements, requirement]
                            });
                          } else {
                            setProcedureForm({
                              ...procedureForm,
                              requirements: requirements.filter(r => r !== requirement)
                            });
                          }
                        }}
                      />
                      <Label htmlFor={requirement} className="text-sm">{requirement}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Special Notes</Label>
                <Textarea
                  id="notes"
                  value={procedureForm.notes}
                  onChange={(e) => setProcedureForm({...procedureForm, notes: e.target.value})}
                  placeholder="Any special considerations or notes for this procedure"
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={props.onScheduleProcedureClose}>
                  Cancel
                </Button>
                <Button onClick={handleProcedureSubmit}>
                  Schedule Procedure
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Procedure Action Modal */}
      <Dialog open={props.showProcedureActionModal} onOpenChange={props.onProcedureActionClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Procedure Actions - {props.selectedProcedure?.name}
            </DialogTitle>
            <DialogDescription>
              Manage procedure status, reschedule, or view detailed information
            </DialogDescription>
          </DialogHeader>
          
          {props.selectedProcedure && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{props.selectedProcedure.name}</CardTitle>
                      <CardDescription>
                        Patient: {props.selectedProcedure.patient} • Surgeon: {props.selectedProcedure.surgeon}
                      </CardDescription>
                    </div>
                    <Badge variant={
                      props.selectedProcedure.status === 'in-progress' ? 'default' :
                      props.selectedProcedure.status === 'completed' ? 'secondary' :
                      props.selectedProcedure.status === 'cancelled' ? 'destructive' :
                      'outline'
                    }>
                      {props.selectedProcedure.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Scheduled Date</p>
                      <p>{format(props.selectedProcedure.scheduledDate, "PPP p")}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Duration</p>
                      <p>{props.selectedProcedure.estimatedDuration} minutes</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Theater</p>
                      <p>{props.selectedProcedure.theater}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Priority</p>
                      <p className="capitalize">{props.selectedProcedure.priority}</p>
                    </div>
                  </div>
                  {props.selectedProcedure.requirements && props.selectedProcedure.requirements.length > 0 && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Requirements</p>
                      <div className="flex flex-wrap gap-1">
                        {props.selectedProcedure.requirements.map((req) => (
                          <Badge key={req} variant="outline" className="text-xs">{req}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Button 
                  className="h-12"
                  onClick={() => {
                    toast.success("Procedure marked as in progress");
                    props.onProcedureActionClose();
                  }}
                >
                  <Activity className="mr-2 h-4 w-4" />
                  Start Procedure
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    toast.success("Opening rescheduling interface...");
                    props.onProcedureActionClose();
                  }}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  Reschedule
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    toast.success("Opening procedure notes...");
                    props.onProcedureActionClose();
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  View Notes
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12"
                  onClick={() => {
                    toast.success("Procedure cancelled");
                    props.onProcedureActionClose();
                  }}
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={props.onProcedureActionClose}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Occupancy Report Modal */}
      <Dialog open={props.showOccupancyReportModal} onOpenChange={props.onOccupancyReportClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bed className="h-5 w-5" />
              Occupancy Analytics Report
            </DialogTitle>
            <DialogDescription>
              Detailed bed utilization, ward efficiency, and capacity planning metrics
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ward Occupancy Rates</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={occupancyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="ward" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="rate" fill="#1F4880" name="Occupancy Rate %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Key Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span>Overall Occupancy</span>
                      <span className="font-medium">81%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Peak Occupancy Time</span>
                      <span className="font-medium">2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Turnover</span>
                      <span className="font-medium">2.3 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Critical Bed Alerts</span>
                      <span className="font-medium text-destructive">2 wards</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>ICU operating at optimal capacity</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <span>General Med B nearing capacity - monitor closely</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                      <span>Consider discharge planning for stable patients</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button variant="outline" onClick={props.onOccupancyReportClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Financial Report Modal */}
      <Dialog open={props.showFinancialReportModal} onOpenChange={props.onFinancialReportClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Financial Analysis Report
            </DialogTitle>
            <DialogDescription>
              Revenue, costs, insurance claims, and profitability metrics
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">₦7.8M</div>
                      <div className="text-sm text-muted-foreground">Monthly Revenue</div>
                      <div className="text-xs text-green-600 mt-1">+8.3% vs last month</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">₦4.8M</div>
                      <div className="text-sm text-muted-foreground">Operating Costs</div>
                      <div className="text-xs text-green-600 mt-1">+2.1% vs last month</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">₦3.0M</div>
                      <div className="text-sm text-muted-foreground">Net Profit</div>
                      <div className="text-xs text-green-600 mt-1">+18.5% vs last month</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue & Cost Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={financialData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`₦${value}M`, '']} />
                      <Line type="monotone" dataKey="revenue" stroke="#1F4880" name="Revenue" />
                      <Line type="monotone" dataKey="costs" stroke="#dc2626" name="Costs" />
                      <Line type="monotone" dataKey="profit" stroke="#8FAF04" name="Profit" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button variant="outline" onClick={props.onFinancialReportClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Quality Report Modal */}
      <Dialog open={props.showQualityReportModal} onOpenChange={props.onQualityReportClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Quality Metrics Report
            </DialogTitle>
            <DialogDescription>
              Patient outcomes, readmission rates, and safety indicators
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {qualityMetrics.map((metric) => (
                  <Card key={metric.metric}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-lg font-bold">{metric.value}{metric.metric.includes('Rate') ? '%' : metric.metric.includes('Satisfaction') ? '%' : ''}</div>
                          <div className="text-sm text-muted-foreground">{metric.metric}</div>
                          <div className="text-xs text-muted-foreground">Target: {metric.target}{metric.metric.includes('Rate') ? '%' : metric.metric.includes('Satisfaction') ? '%' : ''}</div>
                        </div>
                        <div className="text-right">
                          {metric.status === 'above' ? (
                            <CheckCircle className="h-6 w-6 text-green-500" />
                          ) : (
                            <AlertCircle className="h-6 w-6 text-yellow-500" />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Quality Improvements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Patient Satisfaction Above Target</p>
                      <p className="text-sm text-muted-foreground">87% satisfaction rate exceeds 85% target</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Low Readmission Rate</p>
                      <p className="text-sm text-muted-foreground">3.1% readmission rate well below 5% target</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Infection Control Excellence</p>
                      <p className="text-sm text-muted-foreground">1.2% infection rate below 2% target</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button variant="outline" onClick={props.onQualityReportClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Patient Flow Analysis Modal */}
      <Dialog open={props.showPatientFlowAnalysisModal} onOpenChange={props.onPatientFlowAnalysisClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Patient Flow Analysis
            </DialogTitle>
            <DialogDescription>
              Admission patterns, discharge planning, and length of stay analysis
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hourly Patient Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={patientFlowData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="admissions" stroke="#1F4880" name="Admissions" />
                      <Line type="monotone" dataKey="discharges" stroke="#8FAF04" name="Discharges" />
                      <Line type="monotone" dataKey="transfers" stroke="#dc2626" name="Transfers" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">4.2</div>
                      <div className="text-sm text-muted-foreground">Avg Length of Stay</div>
                      <div className="text-xs text-green-600 mt-1">0.3 days below target</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">12:30</div>
                      <div className="text-sm text-muted-foreground">Peak Admission Time</div>
                      <div className="text-xs text-muted-foreground mt-1">Typical pattern</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">2.3h</div>
                      <div className="text-sm text-muted-foreground">Avg Discharge Time</div>
                      <div className="text-xs text-muted-foreground mt-1">Processing efficiency</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Analysis
                </Button>
                <Button variant="outline" onClick={props.onPatientFlowAnalysisClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Clinical Performance Modal */}
      <Dialog open={props.showClinicalPerformanceModal} onOpenChange={props.onClinicalPerformanceClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Clinical Performance Report
            </DialogTitle>
            <DialogDescription>
              Provider productivity, procedure volumes, and clinical outcomes
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Provider Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clinicalData.map((provider) => (
                      <div key={provider.provider} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <Stethoscope className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{provider.provider}</p>
                            <p className="text-sm text-muted-foreground">
                              {provider.patients} patients • {provider.procedures} procedures
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{provider.satisfaction}%</div>
                          <div className="text-sm text-muted-foreground">Satisfaction</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">91%</div>
                      <div className="text-sm text-muted-foreground">Avg Provider Satisfaction</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">28</div>
                      <div className="text-sm text-muted-foreground">Total Procedures</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">80</div>
                      <div className="text-sm text-muted-foreground">Active Patients</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button variant="outline" onClick={props.onClinicalPerformanceClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Operations Report Modal */}
      <Dialog open={props.showOperationsReportModal} onOpenChange={props.onOperationsReportClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Operations Overview Report
            </DialogTitle>
            <DialogDescription>
              Comprehensive hospital operations and efficiency metrics
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh] pr-4">
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">94</div>
                      <div className="text-sm text-muted-foreground">Current Census</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">81%</div>
                      <div className="text-sm text-muted-foreground">Bed Occupancy</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">8</div>
                      <div className="text-sm text-muted-foreground">Procedures Today</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">₦7.8M</div>
                      <div className="text-sm text-muted-foreground">Monthly Revenue</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Operational Efficiency</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Average Length of Stay</span>
                    <span className="font-medium">4.2 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Readmission Rate</span>
                    <span className="font-medium">3.1%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Patient Satisfaction</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Staff Utilization</span>
                    <span className="font-medium">78%</span>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button variant="outline" onClick={props.onOperationsReportClose}>
                  Close
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}