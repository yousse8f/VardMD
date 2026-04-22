import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import {
  UserCog,
  Filter,
  Clock,
  Activity,
  User,
  Stethoscope,
  AlertTriangle,
  CheckCircle2,
  Send,
  Mail,
  Bell,
  Users,
  Building2,
  Heart,
  Thermometer,
  Calendar as CalendarIcon,
  Search
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";
import { EmergencyQueue } from "./EmergencyQueue";
import { useEmergency } from "./EmergencyContext";

interface WaitingPatient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  vitals: {
    bloodPressure: string;
    temperature: string;
    pulse: string;
    spo2?: string;
  };
  nurse: string;
  arrivalTime: string;
  assignedDoctor?: string;
  assignedDepartment?: string;
  status: 'Waiting' | 'Assigned' | 'Urgent';
  triageNotes?: string;
}

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  status: 'Available' | 'Busy' | 'Off Duty';
  currentPatients: number;
  maxCapacity: number;
}

interface DoctorAssignmentProps {
  onStartEmergencyConsultation?: (emergencyCase: any) => void;
}

export function DoctorAssignment({ onStartEmergencyConsultation }: DoctorAssignmentProps = {}) {
  const [filterDepartment, setFilterDepartment] = useState<string>('all');
  const [filterDoctor, setFilterDoctor] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<WaitingPatient | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [selectedDepartmentId, setSelectedDepartmentId] = useState('');
  const [markAsUrgent, setMarkAsUrgent] = useState(false);
  const [activeTab, setActiveTab] = useState('all-patients');

  // Get emergency cases from context
  const { emergencyCases, updateEmergencyCase } = useEmergency();

  // Mock waiting patients data
  const [waitingPatients, setWaitingPatients] = useState<WaitingPatient[]>([
    {
      id: "W001",
      mrn: "MRN-098234",
      name: "Chioma Nwosu",
      age: 34,
      gender: "Female",
      vitals: {
        bloodPressure: "120/80",
        temperature: "36.8",
        pulse: "72",
        spo2: "98"
      },
      nurse: "Nurse Joy Adekunle",
      arrivalTime: new Date().toISOString(),
      status: "Waiting",
      triageNotes: "Routine checkup, stable vitals"
    },
    {
      id: "W002",
      mrn: "MRN-098235",
      name: "Ahmed Bello",
      age: 45,
      gender: "Male",
      vitals: {
        bloodPressure: "145/90",
        temperature: "37.2",
        pulse: "85",
        spo2: "96"
      },
      nurse: "Nurse Grace Obi",
      arrivalTime: new Date(Date.now() - 15 * 60000).toISOString(),
      status: "Urgent",
      triageNotes: "Elevated BP, patient reports chest discomfort"
    },
    {
      id: "W003",
      mrn: "MRN-098236",
      name: "Ngozi Okeke",
      age: 28,
      gender: "Female",
      vitals: {
        bloodPressure: "118/75",
        temperature: "36.5",
        pulse: "68",
        spo2: "99"
      },
      nurse: "Nurse Blessing Nwosu",
      arrivalTime: new Date(Date.now() - 30 * 60000).toISOString(),
      status: "Waiting",
      triageNotes: "Follow-up consultation"
    },
    {
      id: "W004",
      mrn: "MRN-098237",
      name: "Emeka Okafor",
      age: 52,
      gender: "Male",
      vitals: {
        bloodPressure: "130/85",
        temperature: "36.9",
        pulse: "76"
      },
      nurse: "Nurse Joy Adekunle",
      arrivalTime: new Date(Date.now() - 45 * 60000).toISOString(),
      assignedDoctor: "Dr. Adebayo Ogundimu",
      assignedDepartment: "Internal Medicine",
      status: "Assigned"
    }
  ]);

  // Mock doctors data
  const doctors: Doctor[] = [
    {
      id: "D001",
      name: "Dr. Adebayo Ogundimu",
      specialty: "General Practice",
      department: "Internal Medicine",
      status: "Available",
      currentPatients: 3,
      maxCapacity: 8
    },
    {
      id: "D002",
      name: "Dr. Fatima Hassan",
      specialty: "Cardiology",
      department: "Cardiology",
      status: "Available",
      currentPatients: 2,
      maxCapacity: 6
    },
    {
      id: "D003",
      name: "Dr. Emeka Okafor",
      specialty: "Pediatrics",
      department: "Pediatrics",
      status: "Busy",
      currentPatients: 5,
      maxCapacity: 6
    },
    {
      id: "D004",
      name: "Dr. Chioma Nnamdi",
      specialty: "Surgery",
      department: "Surgery",
      status: "Available",
      currentPatients: 1,
      maxCapacity: 5
    }
  ];

  const departments = Array.from(new Set(doctors.map(d => d.department)));

  const handleAssignClick = (patient: WaitingPatient) => {
    setSelectedPatient(patient);
    setShowAssignModal(true);
    setSelectedDoctorId('');
    setSelectedDepartmentId('');
    setMarkAsUrgent(patient.status === 'Urgent');
  };

  const handleAssignDoctor = () => {
    if (!selectedDoctorId) {
      toast.error("Please select a doctor to assign");
      return;
    }

    const doctor = doctors.find(d => d.id === selectedDoctorId);
    const department = departments.find(d => d === selectedDepartmentId) || doctor?.department;

    if (!doctor) return;

    // Update patient status
    setWaitingPatients(prev => prev.map(p => 
      p.id === selectedPatient?.id 
        ? {
            ...p,
            assignedDoctor: doctor.name,
            assignedDepartment: department || '',
            status: markAsUrgent ? 'Urgent' : 'Assigned'
          }
        : p
    ));

    // Show success notification
    toast.success(
      <div>
        <p className="font-medium">Doctor assigned successfully!</p>
        <p className="text-sm text-muted-foreground">
          {selectedPatient?.name} assigned to {doctor.name}
        </p>
        <p className="text-sm text-primary mt-1">
          {markAsUrgent && '🔴 Marked as URGENT • '}
          Doctor has been notified via SMS & Email
        </p>
      </div>,
      { duration: 4000 }
    );

    // Reset and close modal
    setShowAssignModal(false);
    setSelectedPatient(null);
    setSelectedDoctorId('');
    setSelectedDepartmentId('');
    setMarkAsUrgent(false);
  };

  // Filter patients
  const filteredPatients = waitingPatients.filter(patient => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.mrn.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = filterDepartment === 'all' || 
      patient.assignedDepartment === filterDepartment;
    
    const matchesDoctor = filterDoctor === 'all' || 
      patient.assignedDoctor?.includes(filterDoctor);

    return matchesSearch && matchesDepartment && matchesDoctor;
  });

  // Get available doctors for assignment
  const availableDoctors = selectedDepartmentId && selectedDepartmentId !== 'all'
    ? doctors.filter(d => d.department === selectedDepartmentId && d.status !== 'Off Duty')
    : doctors.filter(d => d.status !== 'Off Duty');

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      'Waiting': 'secondary',
      'Assigned': 'default',
      'Urgent': 'destructive'
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Waiting': 'text-yellow-500',
      'Assigned': 'text-green-500',
      'Urgent': 'text-red-500'
    };
    return colors[status] || 'text-muted-foreground';
  };

  const handleStartEmergencyConsultation = (emergencyCase: any) => {
    // Update emergency case status
    updateEmergencyCase(emergencyCase.emergency.tempId, {
      status: 'In Progress',
      startTime: new Date().toISOString()
    });

    toast.success(
      <div>
        <p className="font-medium">Emergency consultation started</p>
        <p className="text-sm text-muted-foreground">
          {emergencyCase.emergency.name} • {emergencyCase.emergency.tempId}
        </p>
        <p className="text-sm text-primary mt-1">
          Opening Emergency Consultation Workspace...
        </p>
      </div>,
      { duration: 3000 }
    );
    
    // Navigate to emergency consultation workspace
    if (onStartEmergencyConsultation) {
      onStartEmergencyConsultation(emergencyCase);
    }
  };

  const criticalCount = emergencyCases.filter(ec => ec.triage?.severity === 'Critical').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Doctor Assignment</h1>
        <p className="text-muted-foreground">
          Manage patient-to-doctor routing after triage and vitals collection
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-amber">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Waiting
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {waitingPatients.filter(p => p.status === 'Waiting').length}
            </p>
            <p className="text-xs mt-1">Awaiting assignment</p>
          </CardContent>
        </Card>

        <Card className="card-green">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Assigned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {waitingPatients.filter(p => p.status === 'Assigned').length}
            </p>
            <p className="text-xs mt-1">Doctor assigned</p>
          </CardContent>
        </Card>

        <Card className="card-red">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Urgent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {waitingPatients.filter(p => p.status === 'Urgent').length}
            </p>
            <p className="text-xs mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Stethoscope className="h-4 w-4" />
              Available Doctors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">
              {doctors.filter(d => d.status === 'Available').length}
            </p>
            <p className="text-xs mt-1">
              of {doctors.length} total
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for All Patients vs Emergency Queue */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all-patients">
              <Users className="h-4 w-4 mr-2" />
              All Patients
            </TabsTrigger>
            <TabsTrigger 
              value="emergency-queue" 
              className={criticalCount > 0 ? 'animate-pulse data-[state=active]:bg-red-600 data-[state=active]:text-white' : ''}
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              🚨 Emergency Queue
              {emergencyCases.length > 0 && (
                <Badge className="ml-2 bg-red-600 text-white">
                  {emergencyCases.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        {/* All Patients Tab */}
        <TabsContent value="all-patients" className="space-y-4">
          {/* Filters & Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Patient Queue
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name or MRN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Building2 className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterDoctor} onValueChange={setFilterDoctor}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Stethoscope className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Doctors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                {doctors.map(doc => (
                  <SelectItem key={doc.id} value={doc.name}>{doc.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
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
                  <TableHead>Nurse</TableHead>
                  <TableHead>Arrival Time</TableHead>
                  <TableHead>Assigned Doctor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                      No patients found in queue
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPatients.map((patient) => (
                    <TableRow key={patient.id} className={patient.status === 'Urgent' ? 'bg-red-50 dark:bg-red-950/20' : ''}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{patient.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {patient.gender} • {patient.age}y
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{patient.mrn}</TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Heart className="h-3 w-3 text-red-500" />
                            <span>BP: {patient.vitals.bloodPressure}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Thermometer className="h-3 w-3 text-orange-500" />
                            <span>Temp: {patient.vitals.temperature}°C</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="h-3 w-3 text-green-500" />
                            <span>Pulse: {patient.vitals.pulse} bpm</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{patient.nurse}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {format(new Date(patient.arrivalTime), 'hh:mm a')}
                        </div>
                      </TableCell>
                      <TableCell>
                        {patient.assignedDoctor ? (
                          <div>
                            <p className="font-medium text-sm">{patient.assignedDoctor}</p>
                            <p className="text-xs text-muted-foreground">{patient.assignedDepartment}</p>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(patient.status)}
                      </TableCell>
                      <TableCell>
                        {patient.status === 'Waiting' || patient.status === 'Urgent' ? (
                          <Button
                            size="sm"
                            variant={patient.status === 'Urgent' ? 'destructive' : 'default'}
                            onClick={() => handleAssignClick(patient)}
                          >
                            <UserCog className="h-4 w-4 mr-2" />
                            Assign Doctor
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAssignClick(patient)}
                          >
                            <UserCog className="h-4 w-4 mr-2" />
                            Reassign
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
        </TabsContent>

        {/* Emergency Queue Tab */}
        <TabsContent value="emergency-queue">
          <EmergencyQueue 
            emergencyCases={emergencyCases}
            onStartConsultation={handleStartEmergencyConsultation}
          />
        </TabsContent>
      </Tabs>

      {/* Assignment Modal */}
      <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCog className="h-5 w-5 text-primary" />
              Assign Doctor to Patient
            </DialogTitle>
            <DialogDescription>
              Select a doctor and department for patient consultation
            </DialogDescription>
          </DialogHeader>

          {selectedPatient && (
            <div className="space-y-6">
              {/* Patient Info */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Patient Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="font-medium">{selectedPatient.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">MRN:</span>
                    <span className="font-mono">{selectedPatient.mrn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age/Gender:</span>
                    <span>{selectedPatient.age}y • {selectedPatient.gender}</span>
                  </div>
                  {selectedPatient.triageNotes && (
                    <div className="pt-2 border-t">
                      <span className="text-muted-foreground">Triage Notes:</span>
                      <p className="mt-1">{selectedPatient.triageNotes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Department Selection */}
              <div className="space-y-2">
                <Label htmlFor="department">Select Department (Optional)</Label>
                <Select 
                  value={selectedDepartmentId}
                  onValueChange={setSelectedDepartmentId}
                >
                  <SelectTrigger>
                    <Building2 className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Doctor Selection */}
              <div className="space-y-2">
                <Label htmlFor="doctor">Select Doctor *</Label>
                <Select 
                  value={selectedDoctorId}
                  onValueChange={setSelectedDoctorId}
                >
                  <SelectTrigger>
                    <Stethoscope className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Choose a doctor..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDoctors.map(doctor => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        <div className="flex items-center justify-between w-full">
                          <div>
                            <p>{doctor.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {doctor.specialty} • {doctor.department}
                            </p>
                          </div>
                          <Badge variant={doctor.status === 'Available' ? 'default' : 'secondary'}>
                            {doctor.currentPatients}/{doctor.maxCapacity}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Urgent Checkbox */}
              <div className="flex items-center space-x-2 p-3 border rounded-lg bg-muted/50">
                <Checkbox
                  id="urgent"
                  checked={markAsUrgent}
                  onCheckedChange={(checked) => setMarkAsUrgent(checked as boolean)}
                />
                <label
                  htmlFor="urgent"
                  className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  Mark as Urgent (Priority Assignment)
                </label>
              </div>

              {/* Notification Info */}
              <div className="p-3 bg-primary/10 rounded-lg space-y-2 text-sm">
                <p className="flex items-center gap-2 font-medium">
                  <Bell className="h-4 w-4 text-primary" />
                  Notifications will be sent to:
                </p>
                <div className="ml-6 space-y-1 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Mail className="h-3 w-3" />
                    Email notification to doctor
                  </p>
                  <p className="flex items-center gap-2">
                    <Send className="h-3 w-3" />
                    SMS alert to doctor's mobile
                  </p>
                  <p className="flex items-center gap-2">
                    <Bell className="h-3 w-3" />
                    In-platform notification
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button onClick={handleAssignDoctor} className="flex-1">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Assign & Notify Doctor
                </Button>
                <Button variant="outline" onClick={() => setShowAssignModal(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}