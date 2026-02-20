import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Stethoscope,
  Clock,
  Activity,
  User,
  Heart,
  Thermometer,
  CheckCircle2,
  AlertCircle,
  Eye,
  PlayCircle,
  Users,
  Calendar as CalendarIcon,
  Bell,
  Wind,
  FileText,
  AlertTriangle
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";
import { PatientTabsManager } from "./PatientTabsManager";
import { ConsultationWorkspace } from "./ConsultationWorkspace";
import { EmergencyConsultationWorkspace } from "./EmergencyConsultationWorkspace";
import { EmergencyPatientData } from "./EmergencyIntakeModal";
import { TriageData } from "./EmergencyTriageScreen";

interface AssignedPatient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  sex: 'Male' | 'Female';
  dateOfBirth: string;
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  photo?: string;
  vitals: {
    bloodPressure: string;
    temperature: string;
    pulse: string;
    respirationRate?: string;
    spo2?: string;
    weight?: string;
    height?: string;
  };
  assignedBy: string;
  timeAssigned: string;
  status: 'Waiting' | 'In Progress' | 'Completed';
  isUrgent: boolean;
  isEmergency?: boolean;
  emergencyData?: {
    emergency: EmergencyPatientData;
    triage: TriageData;
  };
  triageNotes?: string;
  lastEncounter: string;
  totalEncounters: number;
}

type FilterStatus = 'all' | 'today' | 'waiting' | 'in-progress' | 'completed';

export function DoctorsAssignedPatients() {
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('today');
  const [selectedPatientForHistory, setSelectedPatientForHistory] = useState<AssignedPatient | null>(null);
  const [showPatientHistory, setShowPatientHistory] = useState(false);
  const [selectedPatientForConsultation, setSelectedPatientForConsultation] = useState<AssignedPatient | null>(null);
  const [showConsultationWorkspace, setShowConsultationWorkspace] = useState(false);
  const [showEmergencyConsultation, setShowEmergencyConsultation] = useState(false);
  const [selectedEmergencyCase, setSelectedEmergencyCase] = useState<{emergency: EmergencyPatientData; triage: TriageData} | null>(null);

  // Doctor information - would come from auth context in production
  const doctorName = "Dr. Adebayo Ogundimu";
  const doctorSpecialty = "Internal Medicine";

  // Mock assigned patients data
  const [assignedPatients, setAssignedPatients] = useState<AssignedPatient[]>([
    {
      id: "AP001",
      mrn: "MRN-098234",
      name: "Chioma Nwosu",
      age: 34,
      sex: "Female",
      dateOfBirth: "1990-05-15",
      phone: "+234 803 456 7890",
      email: "chioma.nwosu@email.com",
      address: "15 Adeola Odeku Street, Victoria Island, Lagos",
      bloodGroup: "O+",
      photo: "https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      vitals: {
        bloodPressure: "120/80",
        temperature: "36.8",
        pulse: "72",
        respirationRate: "16",
        spo2: "98",
        weight: "65",
        height: "165"
      },
      assignedBy: "Nurse Joy Adekunle",
      timeAssigned: new Date().toISOString(),
      status: "Waiting",
      isUrgent: false,
      triageNotes: "Routine checkup, stable vitals",
      lastEncounter: "2025-09-20",
      totalEncounters: 12
    },
    {
      id: "AP002",
      mrn: "MRN-098235",
      name: "Ahmed Bello",
      age: 45,
      sex: "Male",
      dateOfBirth: "1979-08-22",
      phone: "+234 805 123 4567",
      email: "ahmed.bello@email.com",
      address: "42 Admiralty Way, Lekki Phase 1, Lagos",
      bloodGroup: "A+",
      photo: "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      vitals: {
        bloodPressure: "145/90",
        temperature: "37.2",
        pulse: "85",
        respirationRate: "18",
        spo2: "96",
        weight: "82",
        height: "175"
      },
      assignedBy: "Nurse Grace Obi",
      timeAssigned: new Date(Date.now() - 15 * 60000).toISOString(),
      status: "In Progress",
      isUrgent: true,
      triageNotes: "Elevated BP, patient reports chest discomfort",
      lastEncounter: "2025-10-01",
      totalEncounters: 8
    },
    {
      id: "AP003",
      mrn: "MRN-098236",
      name: "Ngozi Okeke",
      age: 28,
      sex: "Female",
      dateOfBirth: "1996-12-10",
      phone: "+234 807 890 1234",
      email: "ngozi.okeke@email.com",
      address: "78 Fola Osibo Street, Lekki Phase 1, Lagos",
      bloodGroup: "B+",
      photo: "https://images.unsplash.com/photo-1758691461516-7e716e0ca135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      vitals: {
        bloodPressure: "118/75",
        temperature: "36.5",
        pulse: "68",
        respirationRate: "15",
        spo2: "99",
        weight: "58",
        height: "162"
      },
      assignedBy: "Nurse Blessing Nwosu",
      timeAssigned: new Date(Date.now() - 30 * 60000).toISOString(),
      status: "Waiting",
      isUrgent: false,
      triageNotes: "Follow-up consultation for previous treatment",
      lastEncounter: "2025-10-05",
      totalEncounters: 15
    },
    {
      id: "AP004",
      mrn: "MRN-098237",
      name: "Emeka Okafor",
      age: 52,
      sex: "Male",
      dateOfBirth: "1972-03-18",
      phone: "+234 809 234 5678",
      email: "emeka.okafor@email.com",
      address: "23 Bourdillon Road, Ikoyi, Lagos",
      bloodGroup: "AB+",
      photo: "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      vitals: {
        bloodPressure: "130/85",
        temperature: "36.9",
        pulse: "76",
        respirationRate: "17",
        spo2: "97"
      },
      assignedBy: "Nurse Joy Adekunle",
      timeAssigned: new Date(Date.now() - 2 * 60 * 60000).toISOString(),
      status: "Completed",
      isUrgent: false,
      lastEncounter: "2025-10-10",
      totalEncounters: 20
    },
    {
      id: "AP005",
      mrn: "MRN-098238",
      name: "Fatima Hassan",
      age: 41,
      sex: "Female",
      dateOfBirth: "1983-07-25",
      phone: "+234 810 567 8901",
      email: "fatima.hassan@email.com",
      address: "56 Glover Road, Ikoyi, Lagos",
      bloodGroup: "O-",
      photo: "https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      vitals: {
        bloodPressure: "125/80",
        temperature: "36.7",
        pulse: "70"
      },
      assignedBy: "Nurse Grace Obi",
      timeAssigned: new Date(Date.now() - 45 * 60000).toISOString(),
      status: "Waiting",
      isUrgent: false,
      lastEncounter: "2025-10-04",
      totalEncounters: 6
    },
    // Emergency patients
    {
      id: "EMERG001",
      mrn: "TEMP-2025-00042",
      name: "Unknown Male",
      age: 35,
      sex: "Male",
      dateOfBirth: "1989-01-01",
      phone: "N/A",
      email: "N/A",
      address: "Unknown",
      bloodGroup: "Unknown",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      vitals: {
        bloodPressure: "145/95",
        temperature: "38.2",
        pulse: "110",
        respirationRate: "24",
        spo2: "94",
        weight: "75"
      },
      assignedBy: "Emergency Triage - Nurse Ayo",
      timeAssigned: new Date(Date.now() - 12 * 60000).toISOString(),
      status: "Waiting",
      isUrgent: true,
      isEmergency: true,
      emergencyData: {
        emergency: {
          tempId: "TEMP-2025-00042",
          name: "Unknown Male",
          estimatedAge: "35",
          sex: "Male",
          arrivalMode: "Ambulance",
          incidentType: "Accident",
          guardianContact: "",
          photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
          biometricCaptured: false,
          arrivalTime: new Date(Date.now() - 25 * 60000).toISOString()
        },
        triage: {
          tempId: "TEMP-2025-00042",
          vitals: {
            bloodPressure: "145/95",
            heartRate: "110",
            spo2: "94",
            temperature: "38.2",
            respiration: "24",
            bloodGlucose: "120",
            weight: "75"
          },
          traumaNotes: "Road traffic accident. Patient conscious but in pain. Multiple lacerations on left arm and leg. Possible fracture.",
          glasgowComaScale: "14",
          severity: "Critical",
          triageTime: new Date(Date.now() - 18 * 60000).toISOString(),
          nurseName: "Nurse Ayo Adebayo"
        }
      },
      triageNotes: "EMERGENCY: Road traffic accident - requires immediate attention",
      lastEncounter: "N/A",
      totalEncounters: 0
    }
  ]);

  const handleViewHistory = (patient: AssignedPatient) => {
    setSelectedPatientForHistory(patient);
    setShowPatientHistory(true);
  };

  const handleStartConsultation = (patient: AssignedPatient) => {
    // Check if it's an emergency patient
    if (patient.isEmergency && patient.emergencyData) {
      // Update status to In Progress
      setAssignedPatients(prev => prev.map(p => 
        p.id === patient.id ? { ...p, status: 'In Progress' as const } : p
      ));

      toast.success(
        <div>
          <p className="font-medium">🚨 Emergency Consultation Started</p>
          <p className="text-sm text-muted-foreground">
            {patient.name} ({patient.emergencyData.emergency.tempId})
          </p>
        </div>
      );

      // Open emergency consultation workspace
      setSelectedEmergencyCase(patient.emergencyData);
      setShowEmergencyConsultation(true);
      return;
    }

    // Regular consultation flow
    setAssignedPatients(prev => prev.map(p => 
      p.id === patient.id ? { ...p, status: 'In Progress' as const } : p
    ));

    toast.success(
      <div>
        <p className="font-medium">Consultation started</p>
        <p className="text-sm text-muted-foreground">
          {patient.name} - Consultation in progress
        </p>
      </div>
    );

    // Open consultation workspace directly
    setSelectedPatientForConsultation(patient);
    setShowConsultationWorkspace(true);
  };

  const handleCompleteConsultation = (patient: AssignedPatient) => {
    // Update status to Completed
    setAssignedPatients(prev => prev.map(p => 
      p.id === patient.id ? { ...p, status: 'Completed' as const } : p
    ));

    toast.success(
      <div>
        <p className="font-medium">Consultation completed</p>
        <p className="text-sm text-muted-foreground">
          {patient.name} - Consultation marked as complete
        </p>
      </div>
    );
  };

  const handleConsultationComplete = () => {
    if (selectedPatientForConsultation) {
      handleCompleteConsultation(selectedPatientForConsultation);
    }
    setShowConsultationWorkspace(false);
    setSelectedPatientForConsultation(null);
  };

  const handleCloseConsultation = () => {
    setShowConsultationWorkspace(false);
    setSelectedPatientForConsultation(null);
  };

  const handleEmergencyConsultationComplete = () => {
    // Find the emergency patient and mark as completed
    setAssignedPatients(prev => prev.map(p => 
      p.isEmergency && p.emergencyData?.emergency.tempId === selectedEmergencyCase?.emergency.tempId
        ? { ...p, status: 'Completed' as const }
        : p
    ));

    toast.success(
      <div>
        <p className="font-medium">✅ Emergency Consultation Completed</p>
        <p className="text-sm text-muted-foreground">
          {selectedEmergencyCase?.emergency.name} - Consultation finished
        </p>
      </div>
    );

    setShowEmergencyConsultation(false);
    setSelectedEmergencyCase(null);
  };

  const handleCloseEmergencyConsultation = () => {
    setShowEmergencyConsultation(false);
    setSelectedEmergencyCase(null);
  };

  // Filter patients based on selected filter
  const filteredPatients = assignedPatients.filter(patient => {
    switch (filterStatus) {
      case 'today':
        // Show all patients assigned today
        return true;
      case 'waiting':
        return patient.status === 'Waiting';
      case 'in-progress':
        return patient.status === 'In Progress';
      case 'completed':
        return patient.status === 'Completed';
      default:
        return true;
    }
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
      'Waiting': 'secondary',
      'In Progress': 'default',
      'Completed': 'outline'
    };
    const colors: Record<string, string> = {
      'Waiting': 'bg-yellow-500',
      'In Progress': 'bg-blue-500',
      'Completed': 'bg-green-500'
    };
    return (
      <Badge variant={variants[status]}>
        <div className={`h-2 w-2 rounded-full mr-2 ${colors[status]}`} />
        {status}
      </Badge>
    );
  };

  // If viewing patient history, show the tab manager
  if (showPatientHistory && selectedPatientForHistory) {
    return (
      <PatientTabsManager
        initialPatients={[{
          id: selectedPatientForHistory.id,
          mrn: selectedPatientForHistory.mrn,
          name: selectedPatientForHistory.name,
          age: selectedPatientForHistory.age,
          sex: selectedPatientForHistory.sex,
          dateOfBirth: selectedPatientForHistory.dateOfBirth,
          phone: selectedPatientForHistory.phone,
          email: selectedPatientForHistory.email,
          address: selectedPatientForHistory.address,
          bloodGroup: selectedPatientForHistory.bloodGroup,
          lastEncounter: selectedPatientForHistory.lastEncounter,
          totalEncounters: selectedPatientForHistory.totalEncounters,
          status: 'Active' as const
        }]}
        onBack={() => {
          setShowPatientHistory(false);
          setSelectedPatientForHistory(null);
        }}
      />
    );
  }

  // If in emergency consultation workspace, show it
  if (showEmergencyConsultation && selectedEmergencyCase) {
    return (
      <EmergencyConsultationWorkspace
        emergencyCase={selectedEmergencyCase}
        onComplete={handleEmergencyConsultationComplete}
        onClose={handleCloseEmergencyConsultation}
      />
    );
  }

  // If in consultation workspace, show it
  if (showConsultationWorkspace && selectedPatientForConsultation) {
    return (
      <ConsultationWorkspace
        patient={{
          id: selectedPatientForConsultation.id,
          mrn: selectedPatientForConsultation.mrn,
          name: selectedPatientForConsultation.name,
          age: selectedPatientForConsultation.age,
          sex: selectedPatientForConsultation.sex,
          dateOfBirth: selectedPatientForConsultation.dateOfBirth,
          phone: selectedPatientForConsultation.phone,
          email: selectedPatientForConsultation.email,
          address: selectedPatientForConsultation.address,
          bloodGroup: selectedPatientForConsultation.bloodGroup,
          photo: selectedPatientForConsultation.photo,
          vitals: selectedPatientForConsultation.vitals,
          allergies: ['Penicillin', 'Sulfa drugs'], // Mock data
          chronicConditions: ['Hypertension', 'Type 2 Diabetes'], // Mock data
          lastEncounter: selectedPatientForConsultation.lastEncounter,
          triageNotes: selectedPatientForConsultation.triageNotes
        }}
        doctorName={doctorName.replace('Dr. ', '')} // Remove Dr. prefix as it's added in the component
        onClose={handleCloseConsultation}
        onComplete={handleConsultationComplete}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Doctor Name Header */}
      <div className="bg-gradient-to-r from-primary to-primary-hover text-white rounded-lg p-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center">
            <Stethoscope className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{doctorName}</h2>
            <p className="text-white/90">{doctorSpecialty}</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="mb-2">My Assigned Patients</h1>
          <p className="text-muted-foreground">
            View and manage your assigned consultations
          </p>
        </div>
        <Badge variant="outline" className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          {assignedPatients.filter(p => p.status === 'Waiting').length} New Assignments
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-blue">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">{assignedPatients.length}</p>
            <p className="text-xs mt-1">Assigned patients</p>
          </CardContent>
        </Card>

        <Card className="card-amber">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Waiting
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {assignedPatients.filter(p => p.status === 'Waiting').length}
            </p>
            <p className="text-xs mt-1">Awaiting consultation</p>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="h-4 w-4" />
              In Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {assignedPatients.filter(p => p.status === 'In Progress').length}
            </p>
            <p className="text-xs mt-1">Active consultations</p>
          </CardContent>
        </Card>

        <Card className="card-green">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {assignedPatients.filter(p => p.status === 'Completed').length}
            </p>
            <p className="text-xs mt-1">Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              Patient Queue
            </CardTitle>
            <Select 
              value={filterStatus} 
              onValueChange={(value) => setFilterStatus(value as FilterStatus)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="waiting">Waiting</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
      </Card>

      {/* Patients Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>MRN</TableHead>
                  <TableHead>Vitals Summary</TableHead>
                  <TableHead>Assigned By</TableHead>
                  <TableHead>Time Assigned</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      No patients found for the selected filter
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPatients.map((patient) => (
                    <TableRow 
                      key={patient.id}
                      className={
                        patient.isEmergency 
                          ? 'bg-red-50 dark:bg-red-950/20 border-l-4 border-l-red-600 animate-pulse' 
                          : patient.isUrgent 
                          ? 'bg-amber-50 dark:bg-amber-950/20 border-l-4 border-l-amber-500' 
                          : ''
                      }
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {/* Patient Photo */}
                          <div className="h-10 w-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                            {patient.photo ? (
                              <img 
                                src={patient.photo} 
                                alt={patient.name} 
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-primary/10">
                                <User className="h-5 w-5 text-primary" />
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {patient.isEmergency && (
                              <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 animate-pulse" />
                            )}
                            {!patient.isEmergency && patient.isUrgent && (
                              <AlertCircle className="h-4 w-4 text-amber-500 flex-shrink-0" />
                            )}
                            <div>
                              <p className="font-medium flex items-center gap-2">
                                {patient.name}
                                {patient.isEmergency && (
                                  <Badge className="text-xs bg-red-600 hover:bg-red-700 text-white">
                                    🚨 EMERGENCY
                                  </Badge>
                                )}
                                {!patient.isEmergency && patient.isUrgent && (
                                  <Badge variant="destructive" className="text-xs">URGENT</Badge>
                                )}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {patient.sex} • {patient.age}y • {patient.bloodGroup}
                                {patient.isEmergency && (
                                  <span className="ml-2 text-red-600 dark:text-red-400 font-medium">
                                    • {patient.emergencyData?.triage.severity}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{patient.mrn}</TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Heart className="h-3 w-3 text-red-500" />
                            <span>{patient.vitals.bloodPressure} mmHg</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Thermometer className="h-3 w-3 text-orange-500" />
                            <span>{patient.vitals.temperature}°C</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="h-3 w-3 text-green-500" />
                            <span>{patient.vitals.pulse} bpm</span>
                          </div>
                          {patient.vitals.spo2 && (
                            <div className="flex items-center gap-2">
                              <Wind className="h-3 w-3 text-cyan-500" />
                              <span>SpO₂: {patient.vitals.spo2}%</span>
                            </div>
                          )}
                        </div>
                        {patient.triageNotes && (
                          <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                            <div className="flex items-start gap-1">
                              <FileText className="h-3 w-3 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{patient.triageNotes}</span>
                            </div>
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-sm">{patient.assignedBy}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p>{format(new Date(patient.timeAssigned), 'hh:mm a')}</p>
                            <p className="text-xs text-muted-foreground">
                              {format(new Date(patient.timeAssigned), 'MMM dd')}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(patient.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewHistory(patient)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View History
                          </Button>
                          {patient.status === 'Waiting' && (
                            <Button
                              size="sm"
                              onClick={() => handleStartConsultation(patient)}
                              variant={patient.isUrgent ? 'destructive' : 'default'}
                            >
                              <PlayCircle className="h-4 w-4 mr-2" />
                              Start
                            </Button>
                          )}
                          {patient.status === 'In Progress' && (
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => handleCompleteConsultation(patient)}
                            >
                              <CheckCircle2 className="h-4 w-4 mr-2" />
                              Complete
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Consultation Workspace */}
      {showConsultationWorkspace && selectedPatientForConsultation && (
        <ConsultationWorkspace
          patient={selectedPatientForConsultation}
          onComplete={handleConsultationComplete}
          onClose={handleCloseConsultation}
        />
      )}
    </div>
  );
}