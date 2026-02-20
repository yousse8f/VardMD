import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Separator } from "../../ui/separator";
import {
  AlertTriangle,
  Clock,
  Activity,
  Heart,
  Thermometer,
  ArrowRight,
  Search,
  Filter,
  Phone,
  MapPin,
  User
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../../utils/patientImages";
import { PatientDetailsModal } from "../modals/PatientDetailsModal";
import { CallFlowInterface } from "../CallFlowInterface";

interface EmergencyPatient {
  id: string;
  recordNo: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  triageLevel: 'critical' | 'urgent' | 'semi-urgent' | 'non-urgent';
  chiefComplaint: string;
  arrivalTime: string;
  vitals: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    spo2: number;
  };
  location: string;
  contactPhone: string;
  assignedNurse?: string;
  waitTime: number; // minutes
}

const mockEmergencyPatients: EmergencyPatient[] = [
  {
    id: 'ER001',
    recordNo: 'ER-2025-001',
    name: 'Chukwuemeka Okonkwo',
    age: 45,
    gender: 'Male',
    triageLevel: 'critical',
    chiefComplaint: 'Severe chest pain, difficulty breathing',
    arrivalTime: '2025-10-15T14:23:00',
    vitals: {
      bloodPressure: '180/110',
      heartRate: 118,
      temperature: 37.2,
      spo2: 89
    },
    location: 'Emergency Bay 1',
    contactPhone: '+234 803 456 7890',
    assignedNurse: 'Nurse Amina Ibrahim',
    waitTime: 5
  },
  {
    id: 'ER002',
    recordNo: 'ER-2025-002',
    name: 'Fatima Abubakar',
    age: 28,
    gender: 'Female',
    triageLevel: 'urgent',
    chiefComplaint: 'Severe abdominal pain, vomiting',
    arrivalTime: '2025-10-15T14:35:00',
    vitals: {
      bloodPressure: '110/70',
      heartRate: 95,
      temperature: 38.5,
      spo2: 96
    },
    location: 'Emergency Bay 2',
    contactPhone: '+234 805 123 4567',
    assignedNurse: 'Nurse Blessing Eze',
    waitTime: 18
  },
  {
    id: 'ER003',
    recordNo: 'ER-2025-003',
    name: 'Oluwaseun Adebayo',
    age: 7,
    gender: 'Male',
    triageLevel: 'urgent',
    chiefComplaint: 'High fever, convulsions',
    arrivalTime: '2025-10-15T14:40:00',
    vitals: {
      bloodPressure: '90/60',
      heartRate: 142,
      temperature: 39.8,
      spo2: 94
    },
    location: 'Pediatric Emergency',
    contactPhone: '+234 807 987 6543',
    assignedNurse: 'Nurse Joy Okafor',
    waitTime: 23
  },
  {
    id: 'ER004',
    recordNo: 'ER-2025-004',
    name: 'Ibrahim Mohammed',
    age: 52,
    gender: 'Male',
    triageLevel: 'semi-urgent',
    chiefComplaint: 'Deep laceration on left arm',
    arrivalTime: '2025-10-15T14:50:00',
    vitals: {
      bloodPressure: '130/85',
      heartRate: 88,
      temperature: 36.8,
      spo2: 98
    },
    location: 'Emergency Bay 3',
    contactPhone: '+234 809 234 5678',
    assignedNurse: 'Nurse Chioma Nwosu',
    waitTime: 33
  },
  {
    id: 'ER005',
    recordNo: 'ER-2025-005',
    name: 'Ngozi Okafor',
    age: 34,
    gender: 'Female',
    triageLevel: 'semi-urgent',
    chiefComplaint: 'Sprained ankle, moderate pain',
    arrivalTime: '2025-10-15T15:05:00',
    vitals: {
      bloodPressure: '120/78',
      heartRate: 76,
      temperature: 36.6,
      spo2: 99
    },
    location: 'Emergency Bay 4',
    contactPhone: '+234 806 345 6789',
    waitTime: 48
  }
];

const triageConfig = {
  critical: {
    label: 'Critical',
    color: 'bg-red-500 dark:bg-red-600',
    textColor: 'text-red-700 dark:text-red-300',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    borderColor: 'border-red-200 dark:border-red-800',
    icon: AlertTriangle,
    pulse: true
  },
  urgent: {
    label: 'Urgent',
    color: 'bg-orange-500 dark:bg-orange-600',
    textColor: 'text-orange-700 dark:text-orange-300',
    bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    borderColor: 'border-orange-200 dark:border-orange-800',
    icon: AlertTriangle,
    pulse: false
  },
  'semi-urgent': {
    label: 'Semi-Urgent',
    color: 'bg-yellow-500 dark:bg-yellow-600',
    textColor: 'text-yellow-700 dark:text-yellow-300',
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
    icon: Clock,
    pulse: false
  },
  'non-urgent': {
    label: 'Non-Urgent',
    color: 'bg-green-500 dark:bg-green-600',
    textColor: 'text-green-700 dark:text-green-300',
    bgColor: 'bg-green-50 dark:bg-green-950/30',
    borderColor: 'border-green-200 dark:border-green-800',
    icon: Activity,
    pulse: false
  }
};

interface DoctorEmergencyQueueProps {
  onStartConsultation?: (patient: EmergencyPatient) => void;
  onNavigateToConsultation?: (patientId: string, patientName: string) => void;
}

export function DoctorEmergencyQueue({ onStartConsultation, onNavigateToConsultation }: DoctorEmergencyQueueProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTriage, setFilterTriage] = useState<string>('all');
  const [patients] = useState<EmergencyPatient[]>(mockEmergencyPatients);
  const [selectedPatient, setSelectedPatient] = useState<EmergencyPatient | null>(null);
  const [callPatient, setCallPatient] = useState<EmergencyPatient | null>(null);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.recordNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTriage = filterTriage === 'all' || patient.triageLevel === filterTriage;
    
    return matchesSearch && matchesTriage;
  });

  const handleStartConsultation = (patient: EmergencyPatient) => {
    if (onNavigateToConsultation) {
      onNavigateToConsultation(patient.id, patient.name);
    } else if (onStartConsultation) {
      onStartConsultation(patient);
    } else {
      toast.success(`Starting emergency consultation with ${patient.name}`);
    }
  };

  const handleViewDetails = (patient: EmergencyPatient) => {
    setSelectedPatient(patient);
  };

  const handleCall = (patient: EmergencyPatient) => {
    // Navigate to consultation page instead of opening call interface
    if (onNavigateToConsultation) {
      onNavigateToConsultation(patient.id, patient.name);
      toast.success(`Calling ${patient.name} - Opening consultation workspace`);
    } else {
      setCallPatient(patient);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-500" />
          Emergency Queue
        </h2>
        <p className="text-muted-foreground mt-1">
          Patients awaiting emergency consultation
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-600 dark:text-blue-400">Total Today</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {patients.length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Emergency patients</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-600 dark:text-amber-400">Waiting</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {patients.filter(p => p.triageLevel === 'urgent' || p.triageLevel === 'semi-urgent').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting consultation</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-600 dark:text-purple-400">In Progress</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {patients.filter(p => p.triageLevel === 'critical').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Active consultations</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {Math.round(patients.reduce((acc, p) => acc + p.waitTime, 0) / patients.length)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, record number, or complaint..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterTriage} onValueChange={setFilterTriage}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by triage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="semi-urgent">Semi-Urgent</SelectItem>
                <SelectItem value="non-urgent">Non-Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Patient List */}
      <div className="space-y-4">
        {filteredPatients.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No emergency patients match your criteria</p>
            </CardContent>
          </Card>
        ) : (
          filteredPatients.map((patient) => {
            const config = triageConfig[patient.triageLevel];
            const TriageIcon = config.icon;
            
            return (
              <Card 
                key={patient.id} 
                className={`${config.borderColor} border-l-4 hover:shadow-lg transition-all duration-300`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Patient Info */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <img
                            src={getPatientImage(patient.name)}
                            alt={patient.name}
                            className="h-14 w-14 rounded-full object-cover border-2 border-primary/20"
                          />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-lg">{patient.name}</h3>
                              <Badge variant="outline">{patient.gender}</Badge>
                              <Badge variant="outline">{patient.age}y</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{patient.recordNo}</p>
                          </div>
                        </div>
                        
                        <Badge 
                          className={`${config.color} text-white ${config.pulse ? 'animate-pulse' : ''}`}
                        >
                          <TriageIcon className="h-3 w-3 mr-1" />
                          {config.label}
                        </Badge>
                      </div>

                      <div className={`p-4 rounded-lg ${config.bgColor}`}>
                        <p className="font-medium mb-1">Chief Complaint:</p>
                        <p className={config.textColor}>{patient.chiefComplaint}</p>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Blood Pressure</p>
                          <p className="font-medium">{patient.vitals.bloodPressure} mmHg</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Heart Rate</p>
                          <p className="font-medium flex items-center gap-1">
                            <Heart className="h-3 w-3 text-red-500" />
                            {patient.vitals.heartRate} bpm
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                          <p className="font-medium flex items-center gap-1">
                            <Thermometer className="h-3 w-3 text-orange-500" />
                            {patient.vitals.temperature}°C
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">SpO2</p>
                          <p className="font-medium flex items-center gap-1">
                            <Activity className="h-3 w-3 text-blue-500" />
                            {patient.vitals.spo2}%
                          </p>
                        </div>
                      </div>

                      <Separator />

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Wait Time:</span>
                          <span className="font-medium">{patient.waitTime} min</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{patient.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{patient.assignedNurse}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex lg:flex-col gap-2 lg:min-w-[160px]">
                      <Button 
                        className="flex-1 lg:flex-none"
                        onClick={() => handleStartConsultation(patient)}
                      >
                        Start Consult
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1 lg:flex-none"
                        onClick={() => handleViewDetails(patient)}
                      >
                        View Details
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1 lg:flex-none"
                        onClick={() => handleCall(patient)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <PatientDetailsModal
          patient={{
            ...selectedPatient,
            email: `${selectedPatient.name.toLowerCase().replace(' ', '.')}@email.com`,
            medicalHistory: ['Hypertension', 'Type 2 Diabetes'],
            allergies: ['Penicillin'],
            currentMedications: ['Amlodipine 5mg daily', 'Metformin 500mg twice daily']
          }}
          onClose={() => setSelectedPatient(null)}
          onStartConsultation={() => {
            setSelectedPatient(null);
            handleStartConsultation(selectedPatient);
          }}
        />
      )}

      {/* Call Interface */}
      {callPatient && (
        <CallFlowInterface
          patientName={callPatient.name}
          patientId={callPatient.patientId}
          patientPhone={callPatient.contactPhone}
          onEndCall={() => setCallPatient(null)}
        />
      )}
    </div>
  );
}
