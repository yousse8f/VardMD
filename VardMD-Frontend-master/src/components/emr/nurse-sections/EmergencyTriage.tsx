import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../../ui/dialog";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  AlertTriangle, 
  Search, 
  Filter,
  Clock,
  User,
  Phone,
  MapPin,
  Activity,
  Heart,
  Thermometer,
  Plus,
  Eye,
  UserPlus
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";
import { RecordsDesk } from "../RecordsDesk";
import { EmergencyProvider } from "../EmergencyContext";
import { toast } from "sonner@2.0.3";
import { ContinueTriageModal, AdmitPatientModal } from "./NurseModals";

interface EmergencyPatient {
  id: string;
  patientName: string;
  patientId?: string;
  age: number;
  gender: string;
  chiefComplaint: string;
  triageLevel: 'critical' | 'urgent' | 'less-urgent' | 'non-urgent';
  arrivalTime: string;
  vitalSigns?: {
    temperature: string;
    bloodPressure: string;
    heartRate: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
  status: 'waiting' | 'in-triage' | 'assessed' | 'admitted';
  assignedTo?: string;
  notes?: string;
}

const mockEmergencyPatients: EmergencyPatient[] = [
  {
    id: '1',
    patientName: 'Chinedu Okoye',
    patientId: 'PT-2024-0891',
    age: 45,
    gender: 'Male',
    chiefComplaint: 'Severe chest pain radiating to left arm',
    triageLevel: 'critical',
    arrivalTime: '09:15 AM',
    vitalSigns: {
      temperature: '37.2',
      bloodPressure: '160/95',
      heartRate: '110',
      respiratoryRate: '22',
      oxygenSaturation: '94'
    },
    status: 'in-triage',
    assignedTo: 'Dr. Adeyemi Okonkwo'
  },
  {
    id: '2',
    patientName: 'Aisha Bello',
    age: 28,
    gender: 'Female',
    chiefComplaint: 'High fever and severe headache for 3 days',
    triageLevel: 'urgent',
    arrivalTime: '10:30 AM',
    status: 'waiting'
  },
  {
    id: '3',
    patientName: 'Tunde Bakare',
    patientId: 'PT-2024-0567',
    age: 35,
    gender: 'Male',
    chiefComplaint: 'Motorcycle accident - minor injuries',
    triageLevel: 'less-urgent',
    arrivalTime: '11:00 AM',
    vitalSigns: {
      temperature: '36.8',
      bloodPressure: '125/78',
      heartRate: '85',
      respiratoryRate: '16',
      oxygenSaturation: '98'
    },
    status: 'assessed',
    assignedTo: 'Dr. Ngozi Ibe'
  },
  {
    id: '4',
    patientName: 'Blessing Adeyemi',
    age: 22,
    gender: 'Female',
    chiefComplaint: 'Minor cut on hand - needs stitches',
    triageLevel: 'non-urgent',
    arrivalTime: '11:45 AM',
    status: 'waiting'
  }
];

export function EmergencyTriage() {
  const [selectedTab, setSelectedTab] = useState('queue');
  const [searchQuery, setSearchQuery] = useState('');
  const [queueFilter, setQueueFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState<EmergencyPatient | null>(null);
  const [showTriageModal, setShowTriageModal] = useState(false);
  const [showContinueTriageModal, setShowContinueTriageModal] = useState(false);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [selectedTriagePatient, setSelectedTriagePatient] = useState<EmergencyPatient | null>(null);
  const [selectedAdmitPatient, setSelectedAdmitPatient] = useState<EmergencyPatient | null>(null);

  const filteredPatients = mockEmergencyPatients.filter(patient => {
    const matchesSearch = 
      patient.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (patient.patientId && patient.patientId.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = 
      queueFilter === 'all' ||
      (queueFilter === 'critical' && patient.triageLevel === 'critical') ||
      (queueFilter === 'urgent' && patient.triageLevel === 'urgent') ||
      (queueFilter === 'waiting' && patient.status === 'waiting') ||
      (queueFilter === 'assessed' && patient.status === 'assessed');

    return matchesSearch && matchesFilter;
  });

  const getTriageLevelColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-500 text-white';
      case 'urgent':
        return 'bg-orange-500 text-white';
      case 'less-urgent':
        return 'bg-yellow-500 text-white';
      case 'non-urgent':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'admitted':
        return <Badge className="bg-green-500 text-white">Admitted</Badge>;
      case 'assessed':
        return <Badge className="bg-blue-500 text-white">Assessed</Badge>;
      case 'in-triage':
        return <Badge className="bg-purple-500 text-white">In Triage</Badge>;
      default:
        return <Badge variant="outline">Waiting</Badge>;
    }
  };

  const startTriage = (patient: EmergencyPatient) => {
    setSelectedPatient(patient);
    setShowTriageModal(true);
  };

  const handleContinueTriage = (patientId: string, triageData: any) => {
    console.log('Continue triage:', patientId, triageData);
    setShowContinueTriageModal(false);
    setSelectedTriagePatient(null);
  };

  const handleAdmitPatient = (patientId: string, admissionData: any) => {
    console.log('Admit patient:', patientId, admissionData);
    setShowAdmitModal(false);
    setSelectedAdmitPatient(null);
  };

  const stats = {
    total: mockEmergencyPatients.length,
    critical: mockEmergencyPatients.filter(p => p.triageLevel === 'critical').length,
    urgent: mockEmergencyPatients.filter(p => p.triageLevel === 'urgent').length,
    waiting: mockEmergencyPatients.filter(p => p.status === 'waiting').length,
    assessed: mockEmergencyPatients.filter(p => p.status === 'assessed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-500" />
          Emergency & Triage
        </h2>
        <p className="text-muted-foreground mt-1">
          Emergency patient intake, records management, and triage assessment
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="border-2 border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100/50 dark:from-red-950/50 dark:to-red-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-red-700 dark:text-red-300">{stats.total}</p>
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">Total</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100/50 dark:from-red-950/50 dark:to-red-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-red-700 dark:text-red-300">{stats.critical}</p>
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">Critical</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/50 dark:to-orange-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-700 dark:text-orange-300">{stats.urgent}</p>
              <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">Urgent</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-amber-700 dark:text-amber-300">{stats.waiting}</p>
              <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">Waiting</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-700 dark:text-blue-300">{stats.assessed}</p>
              <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">Assessed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="desk">Record Desk</TabsTrigger>
          <TabsTrigger value="queue">Emergency Queue</TabsTrigger>
        </TabsList>

        {/* Record Desk Tab */}
        <TabsContent value="desk" className="mt-6">
          <EmergencyProvider>
            <RecordsDesk />
          </EmergencyProvider>
        </TabsContent>

        {/* Emergency Queue Tab */}
        <TabsContent value="queue" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Emergency Queue</CardTitle>
                  <CardDescription>Patients awaiting triage and treatment</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              {/* Search */}
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by patient name, ID, or complaint..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>

            <CardContent>
              <Tabs value={queueFilter} onValueChange={setQueueFilter}>
                <TabsList className="grid w-full grid-cols-5 mb-6">
                  <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
                  <TabsTrigger value="critical">Critical ({stats.critical})</TabsTrigger>
                  <TabsTrigger value="urgent">Urgent ({stats.urgent})</TabsTrigger>
                  <TabsTrigger value="waiting">Waiting ({stats.waiting})</TabsTrigger>
                  <TabsTrigger value="assessed">Assessed ({stats.assessed})</TabsTrigger>
                </TabsList>

                <TabsContent value={queueFilter}>
                  <div className="space-y-4">
                    {filteredPatients.length === 0 ? (
                      <div className="text-center py-12">
                        <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                        <p className="text-muted-foreground">No emergency patients</p>
                      </div>
                    ) : (
                      filteredPatients.map((patient) => (
                        <div
                          key={patient.id}
                          className="flex items-start gap-4 p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <Avatar className="h-14 w-14 border-2 border-primary/20">
                            <AvatarImage src={getPatientImage(patient.patientName)} />
                            <AvatarFallback>
                              {patient.patientName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold">{patient.patientName}</h4>
                                  <Badge className={getTriageLevelColor(patient.triageLevel)}>
                                    {patient.triageLevel}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {patient.patientId || 'Walk-in Patient'} • {patient.age}y • {patient.gender}
                                </p>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Clock className="h-4 w-4" />
                                  <span>{patient.arrivalTime}</span>
                                </div>
                                {getStatusBadge(patient.status)}
                              </div>
                            </div>

                            <div className="bg-muted/50 p-3 rounded">
                              <p className="text-sm font-medium">Chief Complaint:</p>
                              <p className="text-sm">{patient.chiefComplaint}</p>
                            </div>

                            {patient.vitalSigns && (
                              <div className="grid grid-cols-5 gap-2 text-sm">
                                <div className="flex items-center gap-1">
                                  <Thermometer className="h-3 w-3 text-red-500" />
                                  <span>{patient.vitalSigns.temperature}°C</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Activity className="h-3 w-3 text-blue-500" />
                                  <span>{patient.vitalSigns.bloodPressure}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Heart className="h-3 w-3 text-pink-500" />
                                  <span>{patient.vitalSigns.heartRate} bpm</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Activity className="h-3 w-3 text-cyan-500" />
                                  <span>{patient.vitalSigns.respiratoryRate} rpm</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Activity className="h-3 w-3 text-blue-600" />
                                  <span>{patient.vitalSigns.oxygenSaturation}% SpO2</span>
                                </div>
                              </div>
                            )}

                            {patient.assignedTo && (
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <User className="h-4 w-4" />
                                <span>Assigned to: {patient.assignedTo}</span>
                              </div>
                            )}

                            <div className="flex gap-2 pt-2">
                              {patient.status === 'waiting' && (
                                <Button 
                                  size="sm" 
                                  className="bg-blue-600 hover:bg-blue-700"
                                  onClick={() => startTriage(patient)}
                                >
                                  Start Triage
                                </Button>
                              )}
                              {patient.status === 'in-triage' && (
                                <Button 
                                  size="sm" 
                                  className="bg-purple-600 hover:bg-purple-700"
                                  onClick={() => {
                                    setSelectedTriagePatient(patient);
                                    setShowContinueTriageModal(true);
                                  }}
                                >
                                  Continue Triage
                                </Button>
                              )}
                              {patient.status === 'assessed' && (
                                <Button 
                                  size="sm" 
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => {
                                    setSelectedAdmitPatient(patient);
                                    setShowAdmitModal(true);
                                  }}
                                >
                                  Admit Patient
                                </Button>
                              )}
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => startTriage(patient)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Continue Triage Modal */}
      <ContinueTriageModal
        open={showContinueTriageModal}
        onClose={() => {
          setShowContinueTriageModal(false);
          setSelectedTriagePatient(null);
        }}
        patient={selectedTriagePatient ? {
          id: selectedTriagePatient.id,
          patientName: selectedTriagePatient.patientName,
          patientId: selectedTriagePatient.patientId,
          age: selectedTriagePatient.age,
          gender: selectedTriagePatient.gender,
          chiefComplaint: selectedTriagePatient.chiefComplaint,
          triageLevel: selectedTriagePatient.triageLevel
        } : null}
        onContinueTriage={handleContinueTriage}
      />

      {/* Admit Patient Modal */}
      <AdmitPatientModal
        open={showAdmitModal}
        onClose={() => {
          setShowAdmitModal(false);
          setSelectedAdmitPatient(null);
        }}
        patient={selectedAdmitPatient ? {
          id: selectedAdmitPatient.id,
          patientName: selectedAdmitPatient.patientName,
          patientId: selectedAdmitPatient.patientId,
          age: selectedAdmitPatient.age,
          gender: selectedAdmitPatient.gender,
          chiefComplaint: selectedAdmitPatient.chiefComplaint,
          triageLevel: selectedAdmitPatient.triageLevel
        } : null}
        onAdmitPatient={handleAdmitPatient}
      />

      {/* Triage Assessment Modal */}
      <Dialog open={showTriageModal} onOpenChange={setShowTriageModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Triage Assessment</DialogTitle>
            <DialogDescription>Complete patient triage evaluation</DialogDescription>
          </DialogHeader>

          {selectedPatient && (
            <div className="space-y-4">
              {/* Patient Info */}
              <Card className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={getPatientImage(selectedPatient.patientName)} />
                      <AvatarFallback>
                        {selectedPatient.patientName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{selectedPatient.patientName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedPatient.age}y • {selectedPatient.gender}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Triage Form */}
              <div className="space-y-4">
                <div>
                  <Label>Triage Level</Label>
                  <Select defaultValue={selectedPatient.triageLevel}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical (Red)</SelectItem>
                      <SelectItem value="urgent">Urgent (Orange)</SelectItem>
                      <SelectItem value="less-urgent">Less Urgent (Yellow)</SelectItem>
                      <SelectItem value="non-urgent">Non-Urgent (Green)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Assessment Notes</Label>
                  <Textarea
                    placeholder="Enter triage assessment notes..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label>Assign to Doctor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dr1">Dr. Adeyemi Okonkwo</SelectItem>
                      <SelectItem value="dr2">Dr. Ngozi Ibe</SelectItem>
                      <SelectItem value="dr3">Dr. Ibrahim Mohammed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTriageModal(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => {
                toast.success('Triage assessment completed');
                setShowTriageModal(false);
              }}
            >
              Complete Triage
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
